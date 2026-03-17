import { Body,Param, Controller,Get, Patch, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from '@/auth/guard/auth.guard';
import { UseGuards } from '@nestjs/common';

@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get()
    getAllUsers(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ) {
        return this.usersService.findAll({page,limit});
    }

    @Get(':id')
    getUserById(@Param('id') id: number) {
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    updateUser(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.update(id,updateUserDto);
    }

    @Delete(':id')
    removeUser(@Param('id') id: number) {
        return this.usersService.remove(id);
    }
}
