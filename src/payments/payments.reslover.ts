import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { PaymentsService } from "./payments.service";
import { CreatePaymentInput } from "./dto/create-payment.dto";
import { UpdatePaymentInput } from "./dto/update-payment.dto";
import { Payment } from "./entities/payment.entity";

@Resolver(() => Payment)
export class PaymentsResolver {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Mutation(() => Payment)
  async createPayment(
    @Args("createPaymentInput") createPaymentInput: CreatePaymentInput
  ) {
    return this.paymentsService.create(createPaymentInput);
  }

  @Query(() => [Payment], { name: "getAllPayments" })
  async findAll() {
    return this.paymentsService.findAll();
  }

  @Query(() => Payment, { name: "getPaymentById" })
  async findOne(@Args("id", { type: () => Int }) id: number) {
    return this.paymentsService.findOne(id);
  }

  @Mutation(() => Payment)
  async updatePayment(
    @Args("id", { type: () => Int }) id: number,
    @Args("updatePaymentInput") updatePaymentInput: UpdatePaymentInput
  ) {
    return this.paymentsService.update(id, updatePaymentInput);
  }

  @Mutation(() => Boolean)
  async removePayment(@Args("id", { type: () => Int }) id: number) {
    await this.paymentsService.remove(id);
    return true;
  }
}
