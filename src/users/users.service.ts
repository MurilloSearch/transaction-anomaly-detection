import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {Repository} from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateResult } from 'typeorm/browser';
import bcrypt from 'bcryptjs';
@Injectable()
export class UsersService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: Repository<User>,
    ){}

    async findAll({page,limit}: {page:number,limit:number}) {
        
        const[data,total] = await this.userRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
        });
        
        return {
            data,
            total,
            page,
            lastPage: Math.ceil(total/limit)
        };
    }

    async create(createUserDto: CreateUserDto): Promise<User> {
        return await this.userRepository.save(createUserDto);
    }

    async findOne(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id: id.toString() });
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return user;
    }

    async findOneByEmail(useremail: string) {
        if (!useremail || useremail.trim() === '') {
            throw new NotFoundException(`Need to provide a valid email`);
        }
    return await this.userRepository.findOneBy({ useremail });
  }

    async findByEmailWithPassword(useremail: string): Promise<User> {
    
    if (!useremail || useremail.trim() === '') {
      throw new NotFoundException(`Need to provide a valid email`);
    }
    const user = await this.userRepository.findOne({
        where: { useremail },
      select: ['id', 'username', 'useremail', 'userpassword'],
    });
    
    if(!user) {
      throw new NotFoundException(`User with email ${useremail} not found`);
    }
    return user ?? null;;
  }

    async update(id: number, updateUserDto:UpdateUserDto): Promise<UpdateResult> {
        if (updateUserDto.userpassword) {
            updateUserDto.userpassword = await bcrypt.hash(updateUserDto.userpassword, 10);
        }
        return await this.userRepository.update(id,updateUserDto);
    }

    async remove(id:number): Promise<UpdateResult>{
        const user = await this.findOne(id);
        return await this.userRepository.softDelete(user.id);
    }
}
