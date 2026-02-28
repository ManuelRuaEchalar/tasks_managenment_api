import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ProjectDto } from './dto';
import { UpdateProjectDto } from './dto/updateProject.dto';

@Injectable()
export class ProjectService {
    constructor(private prisma: PrismaService) {}

    async createProject(projectDto: ProjectDto) {
        try{
            const project = await this.prisma.project.create({
                data: {
                    name: projectDto.name,
                    description: projectDto.description,
                    state: projectDto.state
                },
            });

            return project;

        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }
    async editProject(id: number, updateProjectDto: UpdateProjectDto) {
        try {

            const project = await this.prisma.project.update({
                where: { id },
                data: updateProjectDto,
            });

            return project;

        } catch (error){
            throw new InternalServerErrorException(error.message);
        }
    }
    async getProjects() {
        try{
            const projects = await this.prisma.project.findMany({
                orderBy: {
                    id: 'desc',
                },
            });

            return projects;

        } catch (error){
            throw new InternalServerErrorException(error.message);
        }
    }

    async getProject(id: number) {
        try {
            const project = await this.prisma.project.findUnique({
                where: {id},
            });

            if (!project) {
                throw new NotFoundException('Project Not Found');
            }
            return project

        } catch (error) {
            throw new InternalServerErrorException(error.message);

        }
    }

    async deleteProject(id: number) {
        try{
            await this.prisma.project.delete({
                where: {id},
            });
            return { message: "Project deleted succesfully."};

        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }
    async changeProjectState(id: number) {
        try {
            const project = await this.prisma.project.findUnique({
                where: {id},
            });

            if (!project) {
                throw new NotFoundException('Project not found');
            }

            const updatedProject = await this.prisma.project.update({
                where: { id },
                data: {
                    state: !project.state,
                },
            });

            return updatedProject;

        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }

}
