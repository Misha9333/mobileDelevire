import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";

@Injectable()
export class CustomerService {
  constructor(private readonly prisma: PrismaService) {}

  myOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { customerId: userId },
      include: { pickupAddress: true, dropoffAddress: true, courier: { select: { fullName: true, phone: true } }, payment: true },
      orderBy: { createdAt: "desc" }
    });
  }

  async track(id: string, userId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id, customerId: userId },
      include: {
        pickupAddress: true,
        dropoffAddress: true,
        courier: { select: { fullName: true, phone: true, courierProfile: true } },
        history: { orderBy: { createdAt: "asc" } }
      }
    });
    if (!order) throw new NotFoundException("Order not found");
    return order;
  }
}
