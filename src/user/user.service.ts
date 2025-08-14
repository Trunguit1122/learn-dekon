import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class UserService {
     constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: Repository<User>,
     ) {}
     getuser = async ():Promise <User[]> => {
        return this.userRepository.find();
    }
    createuser = async (createUserDto: CreateUserDto):Promise<User> => {
        const user = new User();
        user.name = createUserDto.name;
        user.email = createUserDto.email;
        user.password = createUserDto.password;
        return this.userRepository.save(user);
    }
    findOne = async (id: string):Promise<User> => {
        const user = await this.userRepository.findOne({where: {id}});
        if(!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
}

