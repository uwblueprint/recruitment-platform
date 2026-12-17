import { ExpressContext, ForbiddenError } from "apollo-server-express";
import { GraphQLResolveInfo } from "graphql";

import PositionPermissionService from "../services/implementations/positionPermissionService";
import IPositionPermissionService from "../services/interfaces/IPositionPermissionService";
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

const positionPermissionService: IPositionPermissionService = new PositionPermissionService();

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
  const allowedPositions = await positionPermissionService.getManagedPositions(
    userId,
  );
  return { userId, allowedPositions };
};

const getCallerScope = (context: ExpressContext): Promise<CallerScope> => {
  let scope = scopeByRequest.get(context.req);
  if (!scope) {
    scope = loadCallerScope(context);
    scopeByRequest.set(context.req, scope);
  }
  return scope;
};

/** Rejects a department, or positions outside the caller's scope. */
const assertWithinScope = (
  { department, positions }: Args = {},
  allowedPositions: string[],
) => {
  if (department) {
    throw new ForbiddenError("Only superadmins can filter by department.");
  }
  if (
    positions?.some((position: string) => !allowedPositions.includes(position))
  ) {
    throw new ForbiddenError(
      "You do not manage one or more of the requested positions.",
    );
  }
};

/*
 * List queries are narrowed to the caller's positions with a server-only
 * `allowedPositions` (not in the GraphQL input, so clients can't set it).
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
  scopeArgs((args, allowedPositions) => {
    assertWithinScope(args.filters, allowedPositions);
    return { ...args, filters: { ...args.filters, allowedPositions } };
  });

/** For list queries without `filters`; the resolver reads `allowedPositions` from its args. */
export const scopeArgsToManagedPositions = () =>
  scopeArgs((args, allowedPositions) => {
    assertWithinScope(args, allowedPositions);
    return { ...args, allowedPositions };
  });

/** Returns the applicant record id(s) a field's arguments act on. */
type ApplicantRecordIds = (args: Args) => unknown;

const toIds = (value: unknown): string[] =>
  (Array.isArray(value) ? value : [value])
    .filter((id) => id !== undefined && id !== null)
    .map(String);

/** Maps the admin comment id(s) from `getIds` to their applicant records. */
export const viaAdminComment = (
  getIds: ApplicantRecordIds,
): ApplicantRecordIds => (args) =>
  positionPermissionService.getApplicantRecordIdsByAdminCommentIds(
    toIds(getIds(args)),
  );

/** Maps the interviewed applicant record id(s) from `getIds` to their applicant records. */
export const viaInterviewedApplicantRecord = (
  getIds: ApplicantRecordIds,
): ApplicantRecordIds => (args) =>
  positionPermissionService.getApplicantRecordIdsByInterviewedApplicantRecordIds(
    toIds(getIds(args)),
  );

const isAssignedTo = async (userId: number, applicantRecordId: string) =>
  (await canUserReviewApplicant(userId, applicantRecordId)) ||
  canUserAccessInterview(userId, { applicantRecordId });

/**
 * Rejects the request unless every applicant record it touches is for a
 * position the caller manages, or the caller is assigned to review or
 * interview it. Ids that don't exist are left for the resolver to report.
 */
export const isAuthorizedForApplicantRecordPosition = (
  getApplicantRecordIds: ApplicantRecordIds,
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

    const applicantRecordIds = [
      ...new Set(toIds(await getApplicantRecordIds(args))),
    ];
    const records = await positionPermissionService.getApplicantRecordPositions(
      applicantRecordIds,
    );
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
