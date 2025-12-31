import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiOkResponse, ApiProperty } from '@nestjs/swagger';
class CreateUserDto {
  @ApiProperty()
id: number;  
  @ApiProperty()  
  email: string;
}

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}
    @Get()
    @ApiOkResponse({ 
        type: [CreateUserDto],
        description: 'Successfully retrieved users list',
        
    })
    async getUsers(): Promise<CreateUserDto[]> {
        return this.usersService.findAll();
    }
}
