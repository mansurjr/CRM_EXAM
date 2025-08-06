import { Module } from '@nestjs/common';
import { ExtraLessonsService } from './extra-lessons.service';
import { ExtraLessonsController } from './extra-lessons.controller';

@Module({
  controllers: [ExtraLessonsController],
  providers: [ExtraLessonsService],
})
export class ExtraLessonsModule {}
