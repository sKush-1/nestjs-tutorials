import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';

@Controller('hello')
export class HelloController {
  // dependecy injection
  //
  constructor(private readonly helloService: HelloService) {}

  @Get()
  getHello(): string {
    return this.helloService.getHello();
  }
  @Get('user')
  getHelloWithName(@Query('name') name: string): string {
    return this.helloService.getHelloWithName(name);
  }
  @Get('user/:name')
  getHelloWithParam(@Param('name') name: string): string {
    return this.helloService.getHelloWithName(name);
  }
}
