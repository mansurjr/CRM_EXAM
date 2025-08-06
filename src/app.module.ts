import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { BcryptModule } from "./bcrypt/bcrypt.module";
import { UsersModule } from "./users/users.module";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "path";
import { TokensModule } from "./tokens/tokens.module";
import { AuthService } from "./auth/auth.service";
import { AuthModule } from "./auth/auth.module";
import { AppInitializerService } from "./utils/createSuperAdmin";
import { TeacherModule } from './teachers/teachers.module';
import { GroupsModule } from './groups/groups.module';
import { PaymentsModule } from './payments/payments.module';
import { ShopItemModule } from './shop-item/shop-item.module';
import { StudentsModule } from './students/students.module';
import { ExtraLessonsModule } from './extra-lessons/extra-lessons.module';
import { LeadModule } from './lead/lead.module';
import { StudentShopsModule } from './student-shops/student-shops.module';
import { LessonModule } from './lesson/lesson.module';
import { LeadTrialLesssonModule } from './lead-trial-lessson/lead-trial-lessson.module';
import { GroupTeacherModule } from './group-teacher/group-teacher.module';
import { AttendanceModule } from './attendance/attendance.module';
import { CourseModule } from './course/course.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env" }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), "src/schema.gql"),
      sortSchema: true,
      // playground: true,
    }),
    PrismaModule,
    BcryptModule,
    UsersModule,
    TokensModule,
    AuthModule,
    TeacherModule,
    GroupsModule,
    PaymentsModule,
    ShopItemModule,
    StudentsModule,
    ExtraLessonsModule,
    LeadModule,
    StudentShopsModule,
    LessonModule,
    LeadTrialLesssonModule,
    GroupTeacherModule,
    AttendanceModule,
    CourseModule,
  ],
  controllers: [],
  providers: [AppInitializerService],
})
export class AppModule {}
