import { Controller, Post, Body, Param } from '@nestjs/common';
import {UserService} from './user.service';
import {Get} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import {FindOneParams} from './dto/find-one.params';
import { User } from './user.entity';
@Controller('user')
export class UserController {
    constructor(private readonly userserivce:UserService) {} 
    @Get()
    async getuser():Promise<User[]> {
        const users = await this.userserivce.getuser();
        return users;
    }
    @Post()
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.userserivce.createuser(createUserDto);
    }
    @Get(':id')
    async findOne(@Param() params:FindOneParams):Promise<User> {
        const user = await this.userserivce.findOne(params.id);
        return user;
    }
}
