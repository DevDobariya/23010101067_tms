import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateUserDTO } from './dto/create-user.dto.js';
import bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

    async getAllUsers() {
        const users = await this.prisma.users.findMany();
        return users;
    }

    async createUser(createUserDTO: CreateUserDTO) {
        const role_id = (await this.prisma.roles.findFirstOrThrow({
            where: {
                name: createUserDTO.role
            }
        })).id
        const password = bcrypt.hashSync(createUserDTO.password);
        const { email, name } = createUserDTO;
        const newUser = await this.prisma.users.create({
            data: {
                role_id,
                password,
                email,
                name
            },
            include: {
                roles: true
            }
        })
        return newUser;
    }
}
