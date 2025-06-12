import { PartialType } from '@nestjs/swagger';
import { PostCreateDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(PostCreateDto) {}
