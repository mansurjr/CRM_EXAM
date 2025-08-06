import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { StudentShopPurchaseService } from "./student-shops.service";
import { StudentShop } from "./entities/student-shop.entity";
import { CreateStudentShopDto } from "./dto/create-student-shop.dto";
import { UpdateStudentShopDto } from "./dto/update-student-shop.dto";
import { PurchaseStatus } from "@prisma/client";

@Resolver(() => StudentShop)
export class StudentShopPurchaseResolver {
  constructor(private readonly service: StudentShopPurchaseService) {}

  @Mutation(() => StudentShop)
  createStudentShopPurchase(@Args("input") input: CreateStudentShopDto) {
    return this.service.create(input);
  }

  @Query(() => [StudentShop], { name: "getAllStudentShopPurchases" })
  getAll(
    @Args("status", { type: () => PurchaseStatus, nullable: true })
    status?: PurchaseStatus,
    @Args("studentId", { type: () => Int, nullable: true }) studentId?: number,
    @Args("shopItemId", { type: () => Int, nullable: true })
    shopItemId?: number
  ): Promise<StudentShop[]> {
    return this.service.findAll({ status, studentId, shopItemId });
  }

  @Query(() => StudentShop, { name: "getStudentShopPurchase" })
  findOne(@Args("id", { type: () => Int }) id: number): Promise<StudentShop> {
    return this.service.findOne(id);
  }

  @Mutation(() => StudentShop)
  updateStudentShopPurchase(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateStudentShopDto
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => Boolean)
  removeStudentShopPurchase(
    @Args("id", { type: () => Int }) id: number
  ): Promise<boolean> {
    return this.service.remove(id).then(() => true);
  }
}
