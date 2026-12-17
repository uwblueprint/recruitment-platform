import {
  Op,
  WhereOptions,
  col,
  fn,
  literal,
  where as whereFn,
} from "sequelize";
import { sequelize } from "../models";
import { UserStatusEnum } from "../types";
import { MembersDashboardFilters } from "../types/membersDashboard";

/** Escapes the LIKE wildcards so a searched "%" matches a literal percent sign. */
function escapeLikeWildcards(term: string): string {
  return term.replace(/[\\%_]/g, (character) => `\\${character}`);
}

function escapeList(values: string[]): string {
  return values.map((value) => sequelize.escape(value)).join(", ");
}

/**
 * Builds the where clause for User queries on the members dashboard.
 * Assumes the User model is aliased as "User" (Sequelize's default) and that
 * term records are loaded with a separate include, so no join is in scope.
 */
export default function buildMembersDashboardWhere(
  filters?: MembersDashboardFilters,
): WhereOptions {
  const conditions: unknown[] = [];

  // Status maps onto is_archived. Selecting both statuses (or neither)
  // means no filter.
  const statuses = new Set(filters?.statuses ?? []);
  const wantsActive = statuses.has(UserStatusEnum.ACTIVE);
  const wantsInactive = statuses.has(UserStatusEnum.INACTIVE);
  if (wantsActive !== wantsInactive) {
    conditions.push({ is_archived: wantsInactive });
  }

  const search = filters?.search?.trim().replace(/\s+/g, " ");
  if (search) {
    conditions.push(
      whereFn(
        fn("concat_ws", " ", col("User.first_name"), col("User.last_name")),
        { [Op.iLike]: `%${escapeLikeWildcards(search)}%` },
      ),
    );
  }

  // Role and team are matched against the member's current term record (the
  // latest by createdAt), which is the same record the dashboard row displays.
  const termConditions: string[] = [];
  if (filters?.roles?.length) {
    termConditions.push(`latest.position_id IN (${escapeList(filters.roles)})`);
  }
  if (filters?.teams?.length) {
    // Cast so a malformed id simply doesn't match instead of a uuid cast error.
    termConditions.push(
      `latest.project_id::text IN (${escapeList(filters.teams)})`,
    );
  }
  if (termConditions.length) {
    conditions.push(
      literal(`EXISTS (
        SELECT 1 FROM (
          SELECT utr.position_id, utr.project_id
          FROM user_term_records utr
          WHERE utr.user_id = "User".id
          ORDER BY utr."createdAt" DESC
          LIMIT 1
        ) latest
        WHERE ${termConditions.join(" AND ")}
      )`),
    );
  }

  return conditions.length ? { [Op.and]: conditions } : {};
}
