import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('all')
    async getUsers() {
        return this.userService.getUsers();
    }

    @Get('getById/:id')
    async getUserById(@Param('id') id: string) {
        return this.userService.getUserById(id);
    }
}