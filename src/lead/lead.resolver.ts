// src/leads/leads.resolver.ts
import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { LeadsService } from "./lead.service";
import { Lead } from "./entities/lead.entity";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";

@Resolver(() => Lead)
export class LeadsResolver {
  constructor(private readonly leadsService: LeadsService) {}

  @Mutation(() => Lead)
  createLead(@Args("input") input: CreateLeadDto) {
    return this.leadsService.create(input);
  }

  @Query(() => [Lead], { name: "getAllLeads" })
  findAll() {
    return this.leadsService.findAll();
  }

  @Query(() => Lead, { name: "getLead" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.leadsService.findOne(id);
  }

  @Mutation(() => Lead)
  updateLead(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateLeadDto
  ) {
    return this.leadsService.update(id, input);
  }

  @Mutation(() => Boolean)
  removeLead(@Args("id", { type: () => Int }) id: number) {
    return this.leadsService.remove(id).then(() => true);
  }
}
