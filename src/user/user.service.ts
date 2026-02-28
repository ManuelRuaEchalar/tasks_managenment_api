import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }

    async assignProject(userId: number, projectId: number) {
        try {
            const project = await this.prisma.project.findUnique({
                where: { id: projectId },

            });

            if (!project) {
                throw new NotFoundException("Project not found");
            }

            const userProject = await this.prisma.userProject.create({
                data: {
                    userId: userId,
                    projectId: projectId
                },
            });

            return userProject
        } catch (error) {
            throw new InternalServerErrorException(error.message)

        }
    }

    async getMyProjects(userId: number) {
        try {
            const myProjects = await this.prisma.userProject.findMany({
                where: { userId },
                select: {
                    project: true,
                },
            });

            if (!myProjects) {
                throw new NotFoundException("No projects found for this user")
            }

        } catch (error){
            throw new InternalServerErrorException(error.message)
        }
    }

    async isAdmin(userId: number) {
        const user = await this.prisma.user.findUnique({
            where: {id: userId},
            select: {
                role: true
            },
        });

        if (!user) return false;
        
        return user.role===Role.ADMIN;
    }
}
