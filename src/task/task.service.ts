import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto } from './dto/createTaskDto.dto';
import { UpdateTaskDto } from './dto/updateTaskDto.dto';

@Injectable()
export class TaskService {

    constructor(private prisma: PrismaService) { }

    async createTask(taskDto: CreateTaskDto) {
        try {
            const task = await this.prisma.task.create({
                data: {
                    title: taskDto.title,
                    description: taskDto.description,
                    state: taskDto.state,
                    priority: taskDto.priority,
                    limitDate: taskDto.limitDate,
                    projectId: taskDto.projectId
                },
            });

            return task;

        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }

    }

    async editTask(id: number, taskDto: UpdateTaskDto) {
        try {
            const task = await this.prisma.task.update({
                where: { id },
                data: taskDto,
            });

            if (!task) {
                throw new NotFoundException("Task not found");
            }

            return task;

        } catch (error) {
            throw new InternalServerErrorException(error.message);

        }

    }

    async changeTaskState(id: number, updateTaskDto: UpdateTaskDto) {
        try {
            const task = await this.prisma.task.findUnique({
                where: { id },
            });

            if (!task) {
                throw new NotFoundException("Task not found");
            }

            const newTask = this.prisma.task.update({
                where: { id },
                data: {
                    state: updateTaskDto.state,
                }
            });

            return newTask;

        } catch (error) {
            throw new InternalServerErrorException(error.message);

        }
    }

    async getTask(id: number) {
        try {
            const task = await this.prisma.task.findUnique({
                where: { id }
            });

            if (!task) {
                throw new NotFoundException("task not found");
            }

            return task;

        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }

    }

    async getTasks() {
        try {
            const tasks = await this.prisma.task.findMany({
                orderBy: {
                    id: "desc"
                },
            });

            return tasks;

        } catch (error) {
            throw new InternalServerErrorException(error.message);

        }
    }

    async deteleTask(id: number) {
        try {
            await this.prisma.task.delete({
                where: { id },
            });
            return {message:"task deleted succesfully"};

        } catch (error) {

            throw new InternalServerErrorException(error.message);

        }
    }

}
