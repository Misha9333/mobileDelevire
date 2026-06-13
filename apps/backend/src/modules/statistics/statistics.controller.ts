import { Controller, Get } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { Role } from "@prisma/client";
import { Roles } from "../../common/decorators/roles.decorator";
import { StatisticsService } from "./statistics.service";

@ApiTags("Statistics")
@ApiBearerAuth()
@Controller("statistics")
@Roles(Role.MANAGER, Role.ADMIN)
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get("orders")
  orders() {
    return this.statisticsService.orders();
  }

  @Get("users")
  users() {
    return this.statisticsService.users();
  }

  @Get("revenue")
  revenue() {
    return this.statisticsService.revenue();
  }
}
