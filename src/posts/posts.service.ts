import { Injectable } from '@nestjs/common';
import { CreatePostDto, PostInterface } from './interfaces/post.interface';

@Injectable()
export class PostsService {
  private posts: PostInterface[] = [
    {
      id: 1,
      title: 'First Post',
      content: 'first post content',
      authorName: 'John Doe',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      title: 'Second Post',
      content: 'second post content',
      authorName: 'Jane wzer',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 3,
      title: 'Third Post',
      content: 'third post content',
      authorName: 'Jannifer',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
  findAll(): PostInterface[] {
    return this.posts;
  }

  findOne(id: number): PostInterface | null | undefined {
    if (!this.posts.find((post) => post.id === id)) {
      return null;
    } else {
      return this.posts.find((post) => post.id === id);
    }
  }
  private getNextId(): number {
    return this.posts.length + 1;
  }

  // Accept the DTO class directly
  create(post: CreatePostDto): PostInterface {
    const nextId = this.getNextId();
    const now = new Date();

    const newPost: PostInterface = {
      ...post,
      id: nextId,
      createdAt: now,
      updatedAt: now,
    };

    this.posts.push(newPost);
    return newPost;
  }
}
