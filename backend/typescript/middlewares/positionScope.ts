import { ExpressContext, ForbiddenError } from "apollo-server-express";
import { GraphQLResolveInfo } from "graphql";

import AdminComment from "../models/adminComment.model";
import ApplicantRecord from "../models/applicantRecord.model";
import InterviewedApplicantRecord from "../models/interviewedApplicantRecord.model";
import PositionPermission from "../models/positionPermission.model";
import User from "../models/user.model";
import {
  canUserAccessInterview,
  canUserReviewApplicant,
  getUserIdFromContext,
} from "./auth";

/*
 * Scopes regular admins to the applicant positions their own position manages
 * (see position_permissions). Superadmins and users pass through untouched;
 * the role middlewares in graphql/index.ts still decide who may call a field
 * at all. Fields that already require a review/interview assignment for every
 * role don't need this.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */

type Args = { [key: string]: any };
type Resolver = (
  parent: any,
  args: Args,
  context: ExpressContext,
  info: GraphQLResolveInfo,
) => any;

type CallerScope = {
  userId: number;
  /** null means unrestricted. An empty array means nothing is visible. */
  allowedPositions: string[] | null;
};

// A request can hit several scoped fields; resolve the caller once.
const scopeByRequest = new WeakMap<
  ExpressContext["req"],
  Promise<CallerScope>
>();

const loadCallerScope = async (
  context: ExpressContext,
): Promise<CallerScope> => {
  const userId = await getUserIdFromContext(context);
  const user = await User.findByPk(userId, {
    attributes: ["role", "position"],
  });
  if (user?.role !== "Admin") return { userId, allowedPositions: null };
  if (!user.position) return { userId, allowedPositions: [] };

  const permissions = await PositionPermission.findAll({
    where: { admin_position: user.position },
    attributes: ["managed_position"],
  });
  return {
    userId,
    allowedPositions: permissions.map(
      (permission) => permission.managed_position,
    ),
  };
};

const getCallerScope = (context: ExpressContext): Promise<CallerScope> => {
  let scope = scopeByRequest.get(context.req);
  if (!scope) {
    scope = loadCallerScope(context);
    scopeByRequest.set(context.req, scope);
  }
  return scope;
};

/*
 * List queries are narrowed to the caller's positions with a server-only
 * `allowedPositions` (not in the GraphQL input, so clients can't set it), and
 * lose `department`, which only superadmins may switch between.
 */
const scopeArgs = (
  narrow: (args: Args, allowedPositions: string[]) => Args,
) => {
  return async (
    resolve: Resolver,
    parent: any,
    args: Args,
    context: ExpressContext,
    info: GraphQLResolveInfo,
  ) => {
    const { allowedPositions } = await getCallerScope(context);
    if (allowedPositions === null) {
      return resolve(parent, args, context, info);
    }
    return resolve(parent, narrow(args, allowedPositions), context, info);
  };
};

/** For list queries that take a `filters` argument. */
export const scopeFiltersToManagedPositions = () =>
  scopeArgs((args, allowedPositions) => ({
    ...args,
    filters: { ...args.filters, department: undefined, allowedPositions },
  }));

/** For list queries without `filters`; the resolver reads `allowedPositions` from its args. */
export const scopeArgsToManagedPositions = () =>
  scopeArgs((args, allowedPositions) => ({
    ...args,
    department: undefined,
    allowedPositions,
  }));

/** Finds the applicant record ids a field's arguments act on. */
type ApplicantRecordLookup = (args: Args) => Promise<string[]>;

const toIds = (value: unknown): string[] =>
  (Array.isArray(value) ? value : [value])
    .filter((id) => id !== undefined && id !== null)
    .map(String);

/** `args[name]`: one id or a list of ids. */
export const arg = (name: string): ApplicantRecordLookup => async (args) =>
  toIds(args[name]);

/** `args[input][field]`, or that field of every element when `input` is a list. */
export const inputField = (
  input: string,
  field: string,
): ApplicantRecordLookup => async (args) => {
  const value = args[input];
  const items: Args[] = Array.isArray(value) ? value : [value];
  return items.flatMap((item) => toIds(item?.[field]));
};

/** Maps admin comment ids from `lookup` to their applicant records. */
export const viaAdminComment = (
  lookup: ApplicantRecordLookup,
): ApplicantRecordLookup => async (args) => {
  const ids = await lookup(args);
  if (!ids.length) return [];
  const comments = await AdminComment.findAll({
    where: { id: ids },
    attributes: ["applicant_record_id"],
  });
  return comments.map((comment) => comment.applicant_record_id);
};

/** Maps interviewed applicant record ids from `lookup` to their applicant records. */
export const viaInterviewedApplicantRecord = (
  lookup: ApplicantRecordLookup,
): ApplicantRecordLookup => async (args) => {
  const ids = await lookup(args);
  if (!ids.length) return [];
  const records = await InterviewedApplicantRecord.findAll({
    where: { id: ids },
    attributes: ["applicant_record_id"],
  });
  return records.map((record) => record.applicant_record_id);
};

const isAssignedTo = async (userId: number, applicantRecordId: string) =>
  (await canUserReviewApplicant(userId, applicantRecordId)) ||
  canUserAccessInterview(userId, { applicantRecordId });

/**
 * Rejects the request unless every applicant record it touches is for a
 * position the caller manages, or the caller is assigned to review or
 * interview it. Ids that don't exist are left for the resolver to report.
 */
export const isAuthorizedForApplicantRecordPosition = (
  lookup: ApplicantRecordLookup,
) => {
  return async (
    resolve: Resolver,
    parent: any,
    args: Args,
    context: ExpressContext,
    info: GraphQLResolveInfo,
  ) => {
    const { userId, allowedPositions } = await getCallerScope(context);
    if (allowedPositions === null) {
      return resolve(parent, args, context, info);
    }

    const applicantRecordIds = [...new Set(await lookup(args))];
    const records = applicantRecordIds.length
      ? await ApplicantRecord.findAll({
          where: { id: applicantRecordIds },
          attributes: ["id", "position"],
        })
      : [];
    const outsideScope = records.filter(
      (record) => !allowedPositions.includes(record.position),
    );
    // eslint-disable-next-line no-restricted-syntax
    for (const record of outsideScope) {
      // eslint-disable-next-line no-await-in-loop
      if (!(await isAssignedTo(userId, record.id))) {
        throw new ForbiddenError(
          "You do not manage the position for this applicant.",
        );
      }
    }
    return resolve(parent, args, context, info);
  };
};
