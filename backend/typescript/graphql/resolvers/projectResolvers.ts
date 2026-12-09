import ProjectService from "../../services/implementations/projectService";
import IProjectService from "../../services/interfaces/IProjectService";
import { ProjectDTO } from "../../types";

const projectService: IProjectService = new ProjectService();

const projectResolvers = {
  Query: {
    projects: async (
      _parent: unknown,
      { isArchived }: { isArchived?: boolean },
    ): Promise<ProjectDTO[]> => {
      return projectService.getAllProjects(isArchived ?? undefined);
    },
  },
  Mutation: {
    createProject: (
      _parent: unknown,
      { projectName }: { projectName: string },
    ): Promise<ProjectDTO> => projectService.createProject({ projectName }),
    archiveProject: (
      _parent: unknown,
      { id }: { id: string },
    ): Promise<ProjectDTO> =>
      projectService.updateProject(id, { isArchived: true }),
  },
};

export default projectResolvers;
