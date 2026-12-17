import { ApplicantRecordPosition } from "../../types";

interface IPositionPermissionService {
  /**
   * Get the applicant positions a user may see, from position_permissions.
   * @param userId the user's id
   * @returns null if the user is not a regular admin (no restriction), an
   * empty array if the admin has no position, otherwise the managed positions
   * @throws Error if retrieval fails
   */
  getManagedPositions(userId: number): Promise<string[] | null>;

  /**
   * Get the position of each applicant record. Ids that don't exist are
   * omitted.
   * @param applicantRecordIds the applicant record ids
   * @returns the id and position of each existing applicant record
   * @throws Error if retrieval fails
   */
  getApplicantRecordPositions(
    applicantRecordIds: string[],
  ): Promise<ApplicantRecordPosition[]>;

  /**
   * Get the applicant record ids the given admin comments belong to.
   * @param adminCommentIds the admin comment ids
   * @returns the applicant record id of each existing admin comment
   * @throws Error if retrieval fails
   */
  getApplicantRecordIdsByAdminCommentIds(
    adminCommentIds: string[],
  ): Promise<string[]>;

  /**
   * Get the applicant record ids the given interviewed applicant records
   * belong to.
   * @param interviewedApplicantRecordIds the interviewed applicant record ids
   * @returns the applicant record id of each existing interviewed applicant record
   * @throws Error if retrieval fails
   */
  getApplicantRecordIdsByInterviewedApplicantRecordIds(
    interviewedApplicantRecordIds: string[],
  ): Promise<string[]>;
}

export default IPositionPermissionService;
