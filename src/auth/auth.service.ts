import { Injectable } from '@nestjs/common';
import { AuthBody, CreateBody } from './auth.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserPayload } from './jwt.strategy';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService) { }

    async login(authBody: AuthBody) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: authBody.email }
        });
        
        const isCorrectPassword= await this.isCorrectPassword(authBody.password, existingUser!.password);
        if (!existingUser) {
            throw new Error('User not found');
        }
        if (!isCorrectPassword)
            throw new Error('Incorrect password');
        return await this.authenticateUser({ userId: existingUser.id, email: existingUser.email });
    }

    async register(createBody: CreateBody) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: createBody.email }
        });

        if (existingUser) {
            throw new Error('User already exists');
        }

        const hashedPassword = await this.hashPassword(createBody.password);
        const newUser = await this.prisma.user.create({
            data: {
                email: createBody.email,
                password: hashedPassword,
                firstname: createBody.firstname
            }
        });

        return this.authenticateUser({ userId: newUser.id, email: newUser.email });
    }

    private async hashPassword(password: string): Promise<string> {
        const passwordHash = await bcrypt.hash(password, 10);
        return passwordHash;
    }

    private async isCorrectPassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }

    private authenticateUser({ userId, email } :  UserPayload) {
    
        const payload : UserPayload = { userId, email } ;
        return { access_token : this.jwtService.sign(payload) };
    }
}