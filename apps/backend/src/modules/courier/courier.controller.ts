import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { Role } from "@prisma/client";
import { AuthUser, CurrentUser } from "../../common/decorators/current-user.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { UpdateStatusDto } from "../orders/dto/update-status.dto";
import { CourierService } from "./courier.service";

@ApiTags("Courier")
@ApiBearerAuth()
@Controller("courier")
@Roles(Role.COURIER)
export class CourierController {
  constructor(private readonly courierService: CourierService) {}

  @Get("available-orders")
  availableOrders() {
    return this.courierService.availableOrders();
  }

  @Post("orders/:id/accept")
  accept(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.courierService.accept(id, user);
  }

  @Patch("orders/:id/status")
  updateStatus(@Param("id") id: string, @CurrentUser() user: AuthUser, @Body() dto: UpdateStatusDto) {
    return this.courierService.updateStatus(id, user, dto);
  }

  @Get("my-orders")
  myOrders(@CurrentUser() user: AuthUser) {
    return this.courierService.myOrders(user.id);
  }
}
