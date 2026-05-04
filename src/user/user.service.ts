import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      { id: 1, name: 'sumit' },
      { id: 2, name: 'rohit' },
      { id: 3, name: 'mohit' },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((u) => u.id == id);
    return user;
  }
  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);
    console.log(user);
    if (!user) return `User not found!`;
    return this.helloService.getHelloWithName(user.name);
  }
}
