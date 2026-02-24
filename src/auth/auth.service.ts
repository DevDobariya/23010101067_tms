import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import bcrypt from 'bcryptjs';
import { UserPayload } from './types/UserPayload.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService) { }

    async validateUser(email: string, password: string) {
        const user = await this.prisma.users.findFirst({
            where: { email },
            include: {
                roles: {
                    select: {
                        name: true
                    }
                }
            }
        })

        if (!user) return null;

        if (!bcrypt.compareSync(password, user.password)) return null;

        return user;
    }
    private generateJwtPayload(user: UserPayload) {
        return {
            sub: user.id,
            email: user.email,
            userName: user.name,
            role: user.roles.name,
        };
    }

    signToken(user: UserPayload) {
        return this.jwtService.sign(this.generateJwtPayload(user));
    }
    login(user: UserPayload) {
        const token = this.signToken(user);
        return {
            token
        }
    }
}
