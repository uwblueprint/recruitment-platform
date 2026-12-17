import AdminComment from "../../models/adminComment.model";
import ApplicantRecord from "../../models/applicantRecord.model";
import InterviewedApplicantRecord from "../../models/interviewedApplicantRecord.model";
import PositionPermission from "../../models/positionPermission.model";
import User from "../../models/user.model";
import { ApplicantRecordPosition } from "../../types";
import { getErrorMessage } from "../../utilities/errorUtils";
import logger from "../../utilities/logger";
import IPositionPermissionService from "../interfaces/IPositionPermissionService";

const Logger = logger(__filename);

class PositionPermissionService implements IPositionPermissionService {
  /* eslint-disable class-methods-use-this */

  async getManagedPositions(userId: number): Promise<string[] | null> {
    try {
      const user = await User.findByPk(userId, {
        attributes: ["role", "position"],
      });
      if (user?.role !== "Admin") return null;
      if (!user.position) return [];

      const permissions = await PositionPermission.findAll({
        where: { admin_position: user.position },
        attributes: ["managed_position"],
      });
      return permissions.map((permission) => permission.managed_position);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get managed positions for user ${userId}. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getApplicantRecordPositions(
    applicantRecordIds: string[],
  ): Promise<ApplicantRecordPosition[]> {
    if (!applicantRecordIds.length) return [];
    try {
      const records = await ApplicantRecord.findAll({
        where: { id: applicantRecordIds },
        attributes: ["id", "position"],
      });
      return records.map(({ id, position }) => ({ id, position }));
    } catch (error: unknown) {
      Logger.error(
        `Failed to get applicant record positions. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getApplicantRecordIdsByAdminCommentIds(
    adminCommentIds: string[],
  ): Promise<string[]> {
    if (!adminCommentIds.length) return [];
    try {
      const comments = await AdminComment.findAll({
        where: { id: adminCommentIds },
        attributes: ["applicant_record_id"],
      });
      return comments.map((comment) => comment.applicant_record_id);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get applicant records for admin comments. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getApplicantRecordIdsByInterviewedApplicantRecordIds(
    interviewedApplicantRecordIds: string[],
  ): Promise<string[]> {
    if (!interviewedApplicantRecordIds.length) return [];
    try {
      const records = await InterviewedApplicantRecord.findAll({
        where: { id: interviewedApplicantRecordIds },
        attributes: ["applicant_record_id"],
      });
      return records.map((record) => record.applicant_record_id);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get applicant records for interviewed applicant records. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }
}

export default PositionPermissionService;
