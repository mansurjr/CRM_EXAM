// src/payments/dto/update-payment.input.ts
import { InputType, PartialType } from "@nestjs/graphql";
import { CreatePaymentInput } from "./create-payment.dto";

@InputType()
export class UpdatePaymentInput extends PartialType(CreatePaymentInput) {}
