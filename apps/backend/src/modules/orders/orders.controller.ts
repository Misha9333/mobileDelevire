import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiQuery, ApiTags } from "@nestjs/swagger";
import { OrderStatus, Role } from "@prisma/client";
import { AuthUser, CurrentUser } from "../../common/decorators/current-user.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { AssignCourierDto } from "./dto/assign-courier.dto";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateStatusDto } from "./dto/update-status.dto";
import { OrdersService } from "./orders.service";

@ApiTags("Orders")
@ApiBearerAuth()
@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles(Role.CUSTOMER, Role.MANAGER, Role.ADMIN)
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(user, dto);
  }

  @Get()
  @Roles(Role.MANAGER, Role.ADMIN)
  @ApiQuery({ name: "status", required: false, enum: OrderStatus })
  @ApiQuery({ name: "q", required: false })
  findAll(@Query("status") status?: OrderStatus, @Query("q") q?: string) {
    return this.ordersService.findAll({ status, q });
  }

  @Get(":id")
  getOne(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.ordersService.getOne(id, user);
  }

  @Patch(":id/status")
  @Roles(Role.COURIER, Role.MANAGER, Role.ADMIN)
  updateStatus(@Param("id") id: string, @CurrentUser() user: AuthUser, @Body() dto: UpdateStatusDto) {
    return this.ordersService.updateStatus(id, user, dto);
  }

  @Patch(":id/assign-courier")
  @Roles(Role.MANAGER, Role.ADMIN)
  assignCourier(@Param("id") id: string, @CurrentUser() user: AuthUser, @Body() dto: AssignCourierDto) {
    return this.ordersService.assignCourier(id, dto.courierId, user);
  }

  @Delete(":id")
  @Roles(Role.MANAGER, Role.ADMIN)
  remove(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.ordersService.cancel(id, user);
  }
}
