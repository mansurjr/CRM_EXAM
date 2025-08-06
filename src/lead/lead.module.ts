import { Module } from "@nestjs/common";
import { LeadsService } from "./lead.service";
import { LeadsController } from "./lead.controller";
import { LeadsResolver } from "./lead.resolver";

@Module({
  controllers: [LeadsController],
  providers: [LeadsService, LeadsResolver],
})
export class LeadModule {}
