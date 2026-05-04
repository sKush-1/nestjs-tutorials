export interface PostInterface {
  id: number;
  title: string;
  content: string;
  authorName: string;
  createdAt: Date;
  updatedAt: Date;
}

export class CreatePostDto {
  title: string;
  content: string;
  authorName: string;
}
