export type ProjectDTO = {
  id: string;
  projectName: string;
  isArchived: boolean;
};

export type UpdateProjectDTO = Partial<Omit<ProjectDTO, "id">>;
