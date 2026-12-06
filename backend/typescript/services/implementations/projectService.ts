import Project from "../../models/project.model";
import { CreateProjectDTO, ProjectDTO, UpdateProjectDTO } from "../../types";
import { toProjectDTO } from "../../utilities/dtoUtils";
import { getErrorMessage } from "../../utilities/errorUtils";
import logger from "../../utilities/logger";
import IProjectService from "../interfaces/IProjectService";

const Logger = logger(__filename);

class ProjectService implements IProjectService {
  /* eslint-disable class-methods-use-this */

  async getAllProjects(isArchived?: boolean): Promise<ProjectDTO[]> {
    try {
      const projects = await Project.findAll({
        where: isArchived !== undefined ? { is_archived: isArchived } : {},
        order: [["project_name", "ASC"]],
      });
      return projects.map(toProjectDTO);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get projects. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async createProject(project: CreateProjectDTO): Promise<ProjectDTO> {
    try {
      const projectName = project.projectName.trim();
      // The projects table allows an empty string, so reject it here.
      if (!projectName) {
        throw new Error("Project name is required");
      }

      const newProject = await Project.create({
        project_name: projectName,
      });
      return toProjectDTO(newProject);
    } catch (error: unknown) {
      Logger.error(
        `Failed to create project. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async updateProject(
    id: string,
    project: UpdateProjectDTO,
  ): Promise<ProjectDTO> {
    try {
      const existingProject = await Project.findByPk(id);

      if (!existingProject) {
        throw new Error(`Project id ${id} not found`);
      }

      await existingProject.update({
        ...(project.projectName !== undefined && {
          project_name: project.projectName,
        }),
        ...(project.isArchived !== undefined && {
          is_archived: project.isArchived,
        }),
      });

      return toProjectDTO(existingProject);
    } catch (error: unknown) {
      Logger.error(
        `Failed to update project. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }
}

export default ProjectService;
