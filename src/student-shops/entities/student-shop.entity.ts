import { ObjectType, Field, Int, registerEnumType } from "@nestjs/graphql";
import { PurchaseStatus } from "@prisma/client";
import { Student } from "../../students/entities/student.entity";
import { ShopItem } from "../../shop-item/entities/shop-item.entity";

registerEnumType(PurchaseStatus, {
  name: "PurchaseStatus",
});

@ObjectType()
export class StudentShop {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  studentId: number;

  @Field(() => Int)
  shopItemId: number;

  @Field(() => Date)
  purchasedAt: Date;

  @Field(() => PurchaseStatus)
  status: PurchaseStatus;

  @Field(() => Student)
  student: Student;

  @Field(() => ShopItem)
  shopItem: ShopItem;
}
