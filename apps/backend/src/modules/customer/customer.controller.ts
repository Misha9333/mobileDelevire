import { Controller, Get, Param } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { Role } from "@prisma/client";
import { AuthUser, CurrentUser } from "../../common/decorators/current-user.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { CustomerService } from "./customer.service";

@ApiTags("Customer")
@ApiBearerAuth()
@Controller("customer")
@Roles(Role.CUSTOMER)
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get("my-orders")
  myOrders(@CurrentUser() user: AuthUser) {
    return this.customerService.myOrders(user.id);
  }

  @Get("orders/:id/track")
  track(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.customerService.track(id, user.id);
  }
}
