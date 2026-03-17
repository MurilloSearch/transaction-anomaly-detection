import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UsersService } from '@/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '@/users/dto/create-user.dto';
import bcrypt from '@/../node_modules/bcryptjs';

@Injectable()
export class AuthService {

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ){}

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmailWithPassword(loginDto.useremail);
    if (!user){
      throw new UnauthorizedException('Email is wrong');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.userpassword,user.userpassword);
    if(!isPasswordValid){
      throw new UnauthorizedException('Password is wrong');
    }

    const payload = {useremail: user.useremail, username: user.username};
    const token = await this.jwtService.signAsync(payload);

    return{
      token, payload
    };
  }

  async register({firstname,lastname,useremail,username,userpassword}:CreateUserDto){
    const user = await this.usersService.findOneByEmail(useremail)
    if(user){
      throw new BadRequestException('User already exists')
    }

    await this.usersService.create({
      firstname,lastname,
      useremail,
      username,
      userpassword: await bcrypt.hash(userpassword,10)
    });

    return{
      username, useremail
    };
  }
}
