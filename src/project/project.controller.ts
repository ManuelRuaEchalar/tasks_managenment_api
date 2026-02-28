import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectDto } from './dto';
import { UpdateProjectDto } from './dto/updateProject.dto';

@Controller('projects')
export class ProjectController {
    constructor(private projectService: ProjectService) {}

    @Post()
    createProject(@Body() dto: ProjectDto){
        return this.projectService.createProject(dto);
    }

    @Patch(':id')
    editProject(
        @Param('id', ParseIntPipe) id: number,
        @Body() UpdateProjectDto: UpdateProjectDto,
    ) {
        return this.projectService.editProject(id, UpdateProjectDto);
    }

    @Get()
    getProjects() {
        return this.projectService.getProjects();
    }

    @Get(':id')
    getProject(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.projectService.getProject(id);
    }

    @Delete(':id')
    deleteProject(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.projectService.deleteProject(id);
    }

    @Patch(':id/state')
    changeProjectState(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.projectService.changeProjectState(id);
    }
    
}
