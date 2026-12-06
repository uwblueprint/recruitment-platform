export type ProjectDTO = {
  id: string;
  projectName: string;
  isArchived: boolean;
};

export type CreateProjectDTO = {
  projectName: string;
};

export type UpdateProjectDTO = Partial<Omit<ProjectDTO, "id">>;
