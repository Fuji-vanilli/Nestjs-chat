import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private readonly prismaService: PrismaService) {}

    async getUsers() {
        const users = await this.prismaService.user.findMany({
            select: {
                id: true,
                firstname: true,
                email: true
            }
        });
        return users;
    }

    async getUserById(id: string) {
        const user = await this.prismaService.user.findUnique({
            where: { id },
            select: {
                id: true,
                firstname: true,
                email: true
            }
        });
        return user;
    }
}