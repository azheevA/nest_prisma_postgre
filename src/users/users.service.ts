import { Get, Injectable } from '@nestjs/common';
import { ApiOkResponse, ApiProperty } from '@nestjs/swagger';
import { PrismaService } from 'src/prisma.service';



@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}
    async findAll() {
        return this.prisma.user.findMany({});
    }
    

}
