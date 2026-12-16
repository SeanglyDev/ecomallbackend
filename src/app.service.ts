import { Get, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  @Get('about')
  getabout(): string {
    return 'About Page';
  } 
}
