import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
  getHello(): string {
    return 'Hello Service!';
  }
  getHelloWithName(name: string): string {
    return `Hello ${name}!`;
  }
}
