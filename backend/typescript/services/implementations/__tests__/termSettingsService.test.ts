import Applicant from "../../../models/applicant.model";
import ApplicantRecord from "../../../models/applicantRecord.model";
import Department from "../../../models/department.model";
import InterviewDelegation from "../../../models/interviewDelegation.model";
import InterviewGroup from "../../../models/interviewGroup.model";
import InterviewedApplicantRecord from "../../../models/interviewedApplicantRecord.model";
import Position from "../../../models/position.model";
import PositionTermCycle from "../../../models/positionTermCycle.model";
import ReviewedApplicantRecord from "../../../models/reviewedApplicantRecord.model";
import User from "../../../models/user.model";
import {
  ApplicationStatusEnum,
  compareTermsNewestFirst,
  Email,
} from "../../../types";
import { testSql } from "../../../testUtils/testDb";
import IEmailService from "../../interfaces/emailService";
import TermSettingsService from "../termSettingsService";

// The service takes its transactions from the app's `sequelize` instance, which
// points at the dev database. Point it at the test database instead so these
// tests (which truncate tables) never touch dev data.
//
// The test database schema must already be migrated:
//   POSTGRES_DB_DEV=$POSTGRES_DB_TEST node migrate.js up
jest.mock("../../../models", () => ({
  sequelize: jest.requireActual("../../../testUtils/testDb").testSql,
}));

const FALL = "Fall 2026";
const WINTER = "Winter 2027";

const createApplicant = (term: string, email: string) =>
  Applicant.create({
    first_name: "Test",
    last_name: email,
    email,
    academic_or_coop: "Academic",
    academic_year: "2A",
    heard_from: "Friend",
    location_preference: "Waterloo",
    program: "CS",
    pronouns: "they/them",
    resume_url: "https://example.com/resume.pdf",
    times_applied: 1,
    short_answer_questions: [],
    term,
    submitted_at: new Date(),
  });

const createRecord = async (
  term: string,
  email: string,
  position: string,
  status: string = ApplicationStatusEnum.APPLIED,
) => {
  const applicant = await createApplicant(term, email);
  return ApplicantRecord.create({
    applicant_id: applicant.id,
    position,
    role_specific_questions: [],
    choice: 1,
    status,
  });
};

const createUser = (email: string, overrides: Record<string, unknown> = {}) =>
  User.create({
    email,
    first_name: "Mem",
    last_name: email.split("@")[0],
    auth_id: email,
    role: "User",
    ...overrides,
  });

const sendBulkEmail = jest.fn<
  ReturnType<IEmailService["sendBulkEmail"]>,
  [Email[]]
>();
const emailService: IEmailService = { sendEmail: jest.fn(), sendBulkEmail };

const sentEmails = (): Email[] =>
  sendBulkEmail.mock.calls.flatMap(([messages]) => messages);

const failNextSend = () =>
  sendBulkEmail.mockImplementationOnce(async (messages) => ({
    sent: [],
    failed: messages.map(({ to }) => ({ to, error: "invalid_grant" })),
  }));

describe("pg termSettingsService", () => {
  let service: TermSettingsService;

  beforeEach(async () => {
    await testSql.query(
      "TRUNCATE TABLE positions, applicants, users, interview_groups, departments RESTART IDENTITY CASCADE",
    );
    await Position.bulkCreate([
      { title: "Developer", department: null },
      { title: "Designer", department: null },
    ]);
    sendBulkEmail.mockReset();
    sendBulkEmail.mockImplementation(async (messages) => ({
      sent: messages.map(({ to }) => to),
      failed: [],
    }));
    service = new TermSettingsService(emailService);
  });

  afterAll(async () => {
    await testSql.close();
  });

  describe("compareTermsNewestFirst", () => {
    it("orders by year, then season", () => {
      const terms = [
        "Winter 2023",
        "Fall 2026",
        "Spring 2027",
        "Fall 2027",
        "Winter 2027",
      ];
      expect(terms.sort(compareTermsNewestFirst)).toEqual([
        "Fall 2027",
        "Spring 2027",
        "Winter 2027",
        "Fall 2026",
        "Winter 2023",
      ]);
    });

    it("sorts unrecognised terms last", () => {
      expect(["Misc", "Fall 2026"].sort(compareTermsNewestFirst)).toEqual([
        "Fall 2026",
        "Misc",
      ]);
    });
  });

  describe("getTerms", () => {
    it("returns terms from applicants and cycles, newest first", async () => {
      await createApplicant("Winter 2023", "a@test.com");
      await createApplicant(FALL, "b@test.com");
      await PositionTermCycle.create({
        term: WINTER,
        position: "Developer",
        step: 0,
      });

      expect(await service.getTerms()).toEqual([WINTER, FALL, "Winter 2023"]);
    });
  });

  describe("getTermCycles", () => {
    it("treats a position with no cycle row as step 0 and counts per term", async () => {
      const record = await createRecord(
        FALL,
        "a@test.com",
        "Developer",
        ApplicationStatusEnum.SELECTED,
      );
      await createRecord(WINTER, "b@test.com", "Developer");
      const reviewer = await createUser("r@test.com");
      await ReviewedApplicantRecord.create({
        applicant_record_id: record.id,
        reviewer_id: reviewer.id,
      });

      const cycles = await service.getTermCycles(FALL);
      const developer = cycles.find((c) => c.position === "Developer");
      const designer = cycles.find((c) => c.position === "Designer");

      expect(developer).toMatchObject({
        step: 0,
        stage: "Applications",
        nextAction: "Import applications",
        applicationCount: 1,
        selectedCount: 1,
        reviewerCount: 1,
        interviewerCount: 0,
      });
      expect(designer).toMatchObject({ step: 0, applicationCount: 0 });
    });

    it("leaves out archived positions", async () => {
      await Position.update(
        { is_archived: true },
        { where: { title: "Designer" } },
      );
      const cycles = await service.getTermCycles(FALL);
      expect(cycles.map((c) => c.position)).toEqual(["Developer"]);
    });
  });

  describe("advanceTermCycle", () => {
    const advance = (expectedStep: number, extra = {}) =>
      service.advanceTermCycle({
        term: FALL,
        position: "Developer",
        expectedStep,
        ...extra,
      });

    beforeEach(async () => {
      await createApplicant(FALL, "applicant@test.com");
    });

    it("rejects a term with no data and creates nothing", async () => {
      await expect(
        service.advanceTermCycle({
          term: "Fall 2030",
          position: "Developer",
          expectedStep: 0,
        }),
      ).rejects.toThrow(/no recruitment data/);
      expect(await PositionTermCycle.count()).toBe(0);
    });

    it("rejects an archived position", async () => {
      await Position.update(
        { is_archived: true },
        { where: { title: "Developer" } },
      );
      await expect(advance(0)).rejects.toThrow(/is archived/);
    });

    it("moves a position one step and returns the updated cycle", async () => {
      const cycle = await advance(0);
      expect(cycle).toMatchObject({
        step: 1,
        stepTitle: "Applications imported",
        nextAction: "Start reviews",
      });
      const row = await PositionTermCycle.findOne({
        where: { term: FALL, position: "Developer" },
      });
      expect(row?.step).toBe(1);
    });

    it("rejects a stale expectedStep and leaves the step alone", async () => {
      await advance(0);
      await expect(advance(0)).rejects.toThrow(/no longer at step 0/);
      const row = await PositionTermCycle.findOne({
        where: { term: FALL, position: "Developer" },
      });
      expect(row?.step).toBe(1);
    });

    it("lets only one of two concurrent advances through", async () => {
      const results = await Promise.allSettled([advance(0), advance(0)]);
      expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
      expect(results.filter((r) => r.status === "rejected")).toHaveLength(1);
      const row = await PositionTermCycle.findOne({
        where: { term: FALL, position: "Developer" },
      });
      expect(row?.step).toBe(1);
    });

    it("rejects advancing past the last step", async () => {
      await PositionTermCycle.create({
        term: FALL,
        position: "Developer",
        step: 8,
      });
      await expect(advance(8)).rejects.toThrow(/no further steps/);
    });

    it("rejects an unknown position", async () => {
      await expect(
        service.advanceTermCycle({
          term: FALL,
          position: "Nope",
          expectedStep: 0,
        }),
      ).rejects.toThrow(/does not exist/);
    });

    describe("starting interviews", () => {
      beforeEach(async () => {
        await PositionTermCycle.create({
          term: FALL,
          position: "Developer",
          step: 4,
        });
      });

      it.each([
        ["no dates", {}],
        ["only a start date", { interviewStart: "2026-11-01" }],
        [
          "an end before the start",
          { interviewStart: "2026-11-10", interviewEnd: "2026-11-01" },
        ],
        [
          "a malformed date",
          { interviewStart: "Nov 1", interviewEnd: "2026-11-10" },
        ],
        [
          "an impossible date",
          { interviewStart: "2026-02-31", interviewEnd: "2026-11-10" },
        ],
      ])("rejects %s and does not advance", async (_name, dates) => {
        await expect(advance(4, dates)).rejects.toThrow(
          /valid interview start and end date/,
        );
        const row = await PositionTermCycle.findOne({
          where: { term: FALL, position: "Developer" },
        });
        expect(row?.step).toBe(4);
        expect(row?.interview_start).toBeNull();
      });

      it("stores a valid date range", async () => {
        await createUser("dev@test.com", { position: "Developer" });
        const cycle = await advance(4, {
          interviewStart: "2026-11-01",
          interviewEnd: "2026-11-10",
        });
        expect(cycle).toMatchObject({
          step: 5,
          interviewStart: "2026-11-01",
          interviewEnd: "2026-11-10",
        });
      });
    });
  });

  describe("advanceTermCycle side effects", () => {
    const dates = {
      interviewStart: "2026-11-01",
      interviewEnd: "2026-11-10",
    };

    const atStep = (step: number) =>
      PositionTermCycle.create({ term: FALL, position: "Developer", step });

    const advance = (expectedStep: number, extra = {}) =>
      service.advanceTermCycle({
        term: FALL,
        position: "Developer",
        expectedStep,
        ...extra,
      });

    const currentStep = async () =>
      (
        await PositionTermCycle.findOne({
          where: { term: FALL, position: "Developer" },
        })
      )?.step;

    const createDevelopers = () =>
      Promise.all(
        ["ann", "bob"].map((name) =>
          createUser(`${name}@test.com`, { position: "Developer" }),
        ),
      );

    // Admins sit in the department under their own titles.
    const createAdmins = async () => {
      await Department.bulkCreate([
        { slug: "engineering", name: "Engineering" },
        { slug: "design", name: "Design" },
      ]);
      await Position.create({
        title: "VP Engineering",
        department: "engineering",
      });
      await Position.update(
        { department: "engineering" },
        { where: { title: "Developer" } },
      );
      await Position.update(
        { department: "design" },
        { where: { title: "Designer" } },
      );
      await createUser("vpe@test.com", {
        role: "Admin",
        position: "VP Engineering",
      });
      await createUser("design-admin@test.com", {
        role: "Admin",
        position: "Designer",
      });
      await createUser("former@test.com", {
        role: "Admin",
        position: "VP Engineering",
        is_archived: true,
      });
      await createUser("member@test.com", { position: "Developer" });
    };

    describe("starting reviews", () => {
      beforeEach(async () => {
        await createRecord(FALL, "one@test.com", "Developer");
        await createRecord(FALL, "two@test.com", "Developer");
        await createRecord(FALL, "other@test.com", "Designer");
        await atStep(1);
      });

      it("assigns reviewers and emails each their assignments and a link", async () => {
        await createDevelopers();
        await createUser("gone@test.com", {
          position: "Developer",
          is_archived: true,
        });

        const cycle = await advance(1);

        expect(cycle).toMatchObject({ step: 2, reviewerCount: 2 });
        expect(await ReviewedApplicantRecord.count()).toBe(4);
        const emails = sentEmails();
        expect(emails.map((e) => e.to).sort()).toEqual([
          "ann@test.com",
          "bob@test.com",
        ]);
        emails.forEach(({ htmlBody }) => {
          expect(htmlBody).toContain("one@test.com");
          expect(htmlBody).toContain("two@test.com");
          expect(htmlBody).not.toContain("other@test.com");
          expect(htmlBody).toContain('href="http://localhost:3000/"');
        });
      });

      it("leaves already reviewed applications alone", async () => {
        const [ann, bob] = await createDevelopers();
        const earlier = await createRecord(
          WINTER,
          "earlier@test.com",
          "Developer",
        );
        const started = await ApplicantRecord.findOne({
          where: { position: "Developer" },
          include: [{ model: Applicant, where: { email: "one@test.com" } }],
        });
        // The same pairs delegation would pick, so assigning them again
        // would hit the primary key.
        await ReviewedApplicantRecord.bulkCreate(
          [earlier.id, started?.id].flatMap((applicantRecordId) =>
            [ann, bob].map((reviewer) => ({
              applicant_record_id: applicantRecordId,
              reviewer_id: reviewer.id,
            })),
          ),
        );

        await advance(1);

        expect(await currentStep()).toBe(2);
        // Only "two" was unreviewed.
        expect(await ReviewedApplicantRecord.count()).toBe(6);
        sentEmails().forEach(({ htmlBody }) => {
          expect(htmlBody).toContain("one@test.com");
          expect(htmlBody).toContain("two@test.com");
          expect(htmlBody).not.toContain("earlier@test.com");
        });
      });

      it("leaves a past term's review alone after its reviewer is archived", async () => {
        await createDevelopers();
        const gone = await createUser("gone@test.com", {
          position: "Developer",
          is_archived: true,
        });
        const earlier = await createRecord(
          WINTER,
          "earlier@test.com",
          "Developer",
        );
        await ReviewedApplicantRecord.create({
          applicant_record_id: earlier.id,
          reviewer_id: gone.id,
        });

        await advance(1);

        expect(
          await ReviewedApplicantRecord.count({
            where: { applicant_record_id: earlier.id },
          }),
        ).toBe(1);
      });

      it("keeps the step and assigns nobody when an email fails", async () => {
        await createDevelopers();
        failNextSend();

        await expect(advance(1)).rejects.toThrow(/Failed to email/);

        expect(await currentStep()).toBe(1);
        expect(await ReviewedApplicantRecord.count()).toBe(0);
      });

      it("keeps the step and emails nobody when delegation fails", async () => {
        await expect(advance(1)).rejects.toThrow(/Invalid amount of users/);

        expect(await currentStep()).toBe(1);
        expect(sendBulkEmail).not.toHaveBeenCalled();
      });
    });

    describe.each([
      ["reviews", 2, "Interview", "/admin/review"],
      ["interviews", 6, "Offer", "/admin/interview"],
    ])("closing %s", (_name, step, selection, path) => {
      beforeEach(async () => {
        await atStep(step);
      });

      it("emails the position's department Admins", async () => {
        await createAdmins();

        await advance(step);

        expect(await currentStep()).toBe(step + 1);
        const emails = sentEmails();
        expect(emails.map((e) => e.to)).toEqual(["vpe@test.com"]);
        expect(emails[0].subject).toContain(`${selection} selection is open`);
        expect(emails[0].htmlBody).toContain(`http://localhost:3000${path}"`);
      });

      it("keeps the step when an email fails", async () => {
        await createAdmins();
        failNextSend();

        await expect(advance(step)).rejects.toThrow(/Failed to email/);
        expect(await currentStep()).toBe(step);
      });

      it("keeps the step when there is no Admin to notify", async () => {
        await expect(advance(step)).rejects.toThrow(/no Admins to notify/);
        expect(await currentStep()).toBe(step);
      });
    });

    it.each([3, 5, 7])("only records the step from step %i", async (step) => {
      await createApplicant(FALL, "applicant@test.com");
      await atStep(step);

      await advance(step);

      expect(await currentStep()).toBe(step + 1);
      expect(sendBulkEmail).not.toHaveBeenCalled();
    });

    describe("starting interviews", () => {
      beforeEach(async () => {
        await createRecord(
          FALL,
          "picked@test.com",
          "Developer",
          ApplicationStatusEnum.SELECTED,
        );
        await createRecord(FALL, "passed@test.com", "Developer");
        await createRecord(
          WINTER,
          "later@test.com",
          "Developer",
          ApplicationStatusEnum.SELECTED,
        );
        await atStep(4);
      });

      const expectNothingCreated = async () => {
        expect(await InterviewedApplicantRecord.count()).toBe(0);
        expect(await InterviewGroup.count()).toBe(0);
        expect(await InterviewDelegation.count()).toBe(0);
        const row = await PositionTermCycle.findOne({
          where: { term: FALL, position: "Developer" },
        });
        expect(row).toMatchObject({ step: 4, interview_start: null });
      };

      it("assigns only selected applicants and emails each interviewer", async () => {
        await createDevelopers();

        const cycle = await advance(4, dates);

        expect(cycle).toMatchObject({ step: 5, interviewerCount: 2 });
        expect(await InterviewedApplicantRecord.count()).toBe(1);
        expect(await InterviewGroup.count()).toBe(1);
        expect(await InterviewDelegation.count()).toBe(2);
        const emails = sentEmails();
        expect(emails.map((e) => e.to).sort()).toEqual([
          "ann@test.com",
          "bob@test.com",
        ]);
        const ann = emails.find((e) => e.to === "ann@test.com");
        expect(ann?.htmlBody).toContain("you and Mem bob");
        expect(ann?.htmlBody).toContain("picked@test.com");
        expect(ann?.htmlBody).not.toContain("passed@test.com");
        expect(ann?.htmlBody).not.toContain("later@test.com");
        expect(ann?.htmlBody).toContain(
          "from November 1, 2026 to November 10, 2026",
        );
      });

      it("reuses an existing interview record", async () => {
        await createDevelopers();
        const picked = await ApplicantRecord.findOne({
          where: { status: ApplicationStatusEnum.SELECTED },
          include: [{ model: Applicant, where: { term: FALL } }],
        });
        await InterviewedApplicantRecord.create({
          applicant_record_id: picked?.id,
        });

        await advance(4, dates);

        expect(await InterviewedApplicantRecord.count()).toBe(1);
        expect(await InterviewDelegation.count()).toBe(2);
      });

      it.each([
        ["an active", false],
        ["an archived", true],
      ])("keeps %s interviewer's assignment", async (_name, isArchived) => {
        await createDevelopers();
        const earlier = await createUser("earlier@test.com", {
          position: "Developer",
          is_archived: isArchived,
        });
        const picked = await ApplicantRecord.findOne({
          where: { status: ApplicationStatusEnum.SELECTED },
          include: [{ model: Applicant, where: { term: FALL } }],
        });
        const interviewed = await InterviewedApplicantRecord.create({
          applicant_record_id: picked?.id,
        });
        const group = await InterviewGroup.create({});
        await InterviewDelegation.create({
          interviewed_applicant_record_id: interviewed.id,
          interviewer_id: earlier.id,
          group_id: group.id,
        });

        await advance(4, dates);

        expect(await InterviewDelegation.count()).toBe(1);
      });

      it("creates nothing when an email fails", async () => {
        await createDevelopers();
        failNextSend();

        await expect(advance(4, dates)).rejects.toThrow(/Failed to email/);
        await expectNothingCreated();
      });

      it("creates nothing when delegation fails", async () => {
        await expect(advance(4, dates)).rejects.toThrow(
          /Invalid amount of users/,
        );
        await expectNothingCreated();
        expect(sendBulkEmail).not.toHaveBeenCalled();
      });
    });
  });

  describe("cleanupTerm", () => {
    // Fall has an applicant with reviews, an interview and a group. Winter has
    // the same shape and must be left alone.
    const seedTerm = async (term: string, tag: string) => {
      const record = await createRecord(term, `${tag}@test.com`, "Developer");
      const user = await createUser(`${tag}-member@test.com`);
      await ReviewedApplicantRecord.create({
        applicant_record_id: record.id,
        reviewer_id: user.id,
      });
      const interviewed = await InterviewedApplicantRecord.create({
        applicant_record_id: record.id,
      });
      const group = await InterviewGroup.create({});
      await InterviewDelegation.create({
        interviewed_applicant_record_id: interviewed.id,
        interviewer_id: user.id,
        group_id: group.id,
      });
      await PositionTermCycle.create({
        term,
        position: "Developer",
        step: 3,
      });
    };

    beforeEach(async () => {
      await seedTerm(FALL, "fall");
      await seedTerm(WINTER, "winter");
    });

    it("requires the confirmation to equal the term and deletes nothing otherwise", async () => {
      await expect(service.cleanupTerm(FALL, "fall 2026")).rejects.toThrow(
        /does not match/,
      );
      expect(await Applicant.count({ where: { term: FALL } })).toBe(1);
    });

    it("deletes the term's recruitment data, keeps users and positions, and returns the applicant count", async () => {
      const deleted = await service.cleanupTerm(FALL, FALL);

      expect(deleted).toBe(1);
      expect(await Applicant.count({ where: { term: FALL } })).toBe(0);
      expect(await PositionTermCycle.count({ where: { term: FALL } })).toBe(0);
      expect(await User.count()).toBe(2);
      expect(await Position.count()).toBe(2);

      // Fall's applicant records, reviews, interview records, delegations and
      // group are gone; only Winter's one of each remains.
      expect(await ApplicantRecord.count()).toBe(1);
      expect(await ReviewedApplicantRecord.count()).toBe(1);
      expect(await InterviewedApplicantRecord.count()).toBe(1);
      expect(await InterviewDelegation.count()).toBe(1);
      expect(await InterviewGroup.count()).toBe(1);

      expect(await Applicant.count({ where: { term: WINTER } })).toBe(1);
      expect(await PositionTermCycle.count({ where: { term: WINTER } })).toBe(
        1,
      );
    });

    it("keeps an interview group that another term still uses", async () => {
      const fallGroup = await InterviewDelegation.findOne({
        include: [{ model: User, where: { email: "fall-member@test.com" } }],
      });
      const winterDelegation = await InterviewDelegation.findOne({
        include: [{ model: User, where: { email: "winter-member@test.com" } }],
      });
      // Put Winter's interview in the same group as Fall's.
      await InterviewDelegation.update(
        { group_id: fallGroup?.group_id },
        { where: { group_id: winterDelegation?.group_id } },
      );

      await service.cleanupTerm(FALL, FALL);

      const remaining = await InterviewDelegation.findAll();
      expect(remaining.map((d) => d.group_id)).toEqual([fallGroup?.group_id]);
      expect(
        await InterviewGroup.count({ where: { id: fallGroup?.group_id } }),
      ).toBe(1);
    });

    it("returns 0 for a term with no data", async () => {
      expect(await service.cleanupTerm("Fall 2030", "Fall 2030")).toBe(0);
    });
  });
});
