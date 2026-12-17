export interface PositionDTO {
  title: string;
  isArchived: boolean;
}

export type ApplicantRecordPosition = {
  id: string;
  position: string;
};

export type PositionScope = {
  /**
   * Set by the position scope middleware for regular admins, never by
   * clients. An empty list matches nothing.
   */
  allowedPositions?: string[];
};
