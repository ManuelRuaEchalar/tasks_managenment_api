import { Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { type User } from '@prisma/client';
import { GetUser } from 'src/auth/decorator/get-user.decorator';
import { JwtGuard } from 'src/auth/guard';
import { UserService } from './user.service';

@UseGuards(JwtGuard)
@Controller('users')
export class UserController {

    constructor( private userService: UserService) {}

    @Get('me')
    getMe(@GetUser() user: User){
        return user;
    }

    @Post(':userId/projects/:projectId')
    async assignProject(
        @Param('projectId', ParseIntPipe) projectId: number, @Param('userId', ParseIntPipe) userId: number,
        @Req() req
    ) {
        const myId = req.user.sub;
        const isAdmin = await this.userService.isAdmin(myId)
        if (!isAdmin) throw new Error ("You cant assign user to a project, only admins can assigns projects to users.")
        return this.userService.assignProject(userId, projectId);
    }

    @Get()
    getMyProjects(
        @Req() req
    ) 
    {
        const myId = req.user.sub
        return this.userService.getMyProjects(myId);
    }

    @Patch()
    editUser() {}
}
