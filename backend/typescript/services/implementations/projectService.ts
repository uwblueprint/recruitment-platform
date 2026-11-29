import Project from "../../models/project.model";
import { ProjectDTO, UpdateProjectDTO } from "../../types";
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

  async updateProject(
    id: string,
    project: UpdateProjectDTO,
  ): Promise<ProjectDTO> {
    try {
      const updateResult = await Project.update(
        {
          ...(project.projectName !== undefined && {
            project_name: project.projectName,
          }),
          ...(project.isArchived !== undefined && {
            is_archived: project.isArchived,
          }),
        },
        { where: { id }, returning: true },
      );

      if (!updateResult[0]) {
        throw new Error(`Project id ${id} not found`);
      }

      const [, [updatedProject]] = updateResult;
      return toProjectDTO(updatedProject);
    } catch (error: unknown) {
      Logger.error(
        `Failed to update project. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }
}

export default ProjectService;
