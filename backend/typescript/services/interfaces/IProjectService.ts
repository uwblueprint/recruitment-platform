import { CreateProjectDTO, ProjectDTO, UpdateProjectDTO } from "../../types";

interface IProjectService {
  /**
   * Get projects, optionally filtered by archived status.
   * @param isArchived - true for archived, false for non-archived; omit for all projects.
   * @returns the array of ProjectDTOs
   * @throws Error if projects retrieval fails
   */
  getAllProjects(isArchived?: boolean): Promise<ProjectDTO[]>;

  /**
   * Create a project.
   * @param project the project to create
   * @returns the created ProjectDTO
   * @throws Error if the project name is empty or creation fails
   */
  createProject(project: CreateProjectDTO): Promise<ProjectDTO>;

  /**
   * Update a project.
   * @param id the project id
   * @param project the fields to update
   * @returns the updated ProjectDTO
   * @throws Error if the project does not exist or the update fails
   */
  updateProject(id: string, project: UpdateProjectDTO): Promise<ProjectDTO>;
}

export default IProjectService;
