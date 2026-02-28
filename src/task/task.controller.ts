import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/createTaskDto.dto';
import { UpdateTaskDto } from './dto/updateTaskDto.dto';

@Controller('tasks')
export class TaskController {
    constructor( private taskService: TaskService) {}

    @Post()
    createTask(@Body() taskDto: CreateTaskDto) {
        return this.taskService.createTask(taskDto);
    }

    @Patch(':id')
    updateTask(@Param('id', ParseIntPipe) id: number, @Body() updatedTask: UpdateTaskDto)
    {
        return this.taskService.editTask(id, updatedTask);
    }

    @Patch(':id')
    changeTaskState(@Param('id', ParseIntPipe) id: number, @Body() updatedTask: UpdateTaskDto)
    {
        return this.taskService.changeTaskState(id, updatedTask);
    }

    @Get(':id')
    getTask( @Param('id', ParseIntPipe) id: number ) {
        return this.taskService.getTask(id);
    }

    @Get()
    getTasks() 
    {
        return this.taskService.getTasks();
    }

    @Delete(':id')
    deleteTask(@Param('id', ParseIntPipe) id: number) 
    {
        return this.taskService.deteleTask(id);    
    }
    
}
