import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import type { RequestWithUser } from './jwt.strategy';
import { UserService } from 'src/user/user.service';

export type AuthBody = {
    email: string;
    password: string;
};

export type CreateBody = {
    firstname: string;
    email: string;
    password: string;
};

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService
    ) { }

    @Post('login')
    async login(@Body() authBody: AuthBody) {
        return this.authService.login(authBody);
    }

    @Post('register')
    async register(@Body() createBody: CreateBody) {
        return this.authService.register(createBody);
    }       
    
    @UseGuards(JwtAuthGuard)
    @Get()
    async authenticatedUser(@Request() request: RequestWithUser) {
        return await this.userService.getUserById(request.user.userId);
    }
}