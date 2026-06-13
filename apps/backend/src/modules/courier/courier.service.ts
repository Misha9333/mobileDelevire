import { Injectable } from "@nestjs/common";
import { OrderStatus } from "@prisma/client";
import { AuthUser } from "../../common/decorators/current-user.decorator";
import { PrismaService } from "../../common/prisma/prisma.service";
import { OrdersService } from "../orders/orders.service";

@Injectable()
export class CourierService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly orders: OrdersService
  ) {}

  availableOrders() {
    return this.prisma.order.findMany({
      where: { courierId: null, status: { in: [OrderStatus.CREATED, OrderStatus.CONFIRMED] } },
      include: { pickupAddress: true, dropoffAddress: true, customer: { select: { fullName: true, phone: true } } },
      orderBy: { createdAt: "asc" }
    });
  }

  async accept(id: string, user: AuthUser) {
    await this.prisma.order.update({
      where: { id },
      data: { courierId: user.id, status: OrderStatus.ACCEPTED }
    });
    return this.orders.updateStatus(id, user, { status: OrderStatus.ACCEPTED, comment: "Courier accepted the order" });
  }

  updateStatus(id: string, user: AuthUser, dto: { status: OrderStatus; comment?: string }) {
    return this.orders.updateStatus(id, user, dto);
  }

  myOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { courierId: userId, status: { notIn: [OrderStatus.DELIVERED, OrderStatus.CANCELLED] } },
      include: { pickupAddress: true, dropoffAddress: true, customer: { select: { fullName: true, phone: true } }, payment: true },
      orderBy: { updatedAt: "desc" }
    });
  }
}
