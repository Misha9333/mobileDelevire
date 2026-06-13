import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { OrderStatus, Role } from "@prisma/client";
import { AuthUser } from "../../common/decorators/current-user.decorator";
import { PrismaService } from "../../common/prisma/prisma.service";
import { NotificationsService } from "../notifications/notifications.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateStatusDto } from "./dto/update-status.dto";

const includeOrder = {
  customer: { select: { id: true, fullName: true, email: true, phone: true } },
  courier: { select: { id: true, fullName: true, email: true, phone: true } },
  pickupAddress: true,
  dropoffAddress: true,
  payment: true,
  history: { orderBy: { createdAt: "asc" }, include: { actor: { select: { id: true, fullName: true, role: true } } } }
} as const;

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService
  ) {}

  async create(user: AuthUser, dto: CreateOrderDto) {
    const customerId = user.role === Role.CUSTOMER ? user.id : user.id;
    const trackingNumber = `DLV-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const pickup = await this.prisma.deliveryAddress.create({ data: dto.pickupAddress });
    const dropoff = await this.prisma.deliveryAddress.create({ data: dto.dropoffAddress });
    const created = await this.prisma.order.create({
      data: {
        trackingNumber,
        customerId,
        status: OrderStatus.CREATED,
        pickupAddressId: pickup.id,
        dropoffAddressId: dropoff.id,
        cargoDescription: dto.cargoDescription,
        cargoWeightKg: dto.cargoWeightKg,
        declaredValue: dto.declaredValue,
        deliveryPrice: dto.deliveryPrice,
        scheduledFrom: dto.scheduledFrom ? new Date(dto.scheduledFrom) : undefined,
        scheduledTo: dto.scheduledTo ? new Date(dto.scheduledTo) : undefined,
        comment: dto.comment
      },
    });

    await this.prisma.payment.create({
      data: {
        orderId: created.id,
        amount: dto.deliveryPrice
      }
    });
    await this.prisma.orderHistory.create({
      data: {
        orderId: created.id,
        status: OrderStatus.CREATED,
        changedBy: user.id,
        comment: "Order created"
      }
    });
    const order = await this.prisma.order.findUniqueOrThrow({ where: { id: created.id }, include: includeOrder });
    await this.notifications.notifyManagers("New delivery request", `Order ${order.trackingNumber} is waiting for assignment.`, { orderId: order.id });
    return order;
  }

  findAll(filter: { status?: OrderStatus; q?: string }) {
    return this.prisma.order.findMany({
      where: {
        status: filter.status,
        OR: filter.q
          ? [
              { trackingNumber: { contains: filter.q, mode: "insensitive" } },
              { cargoDescription: { contains: filter.q, mode: "insensitive" } }
            ]
          : undefined
      },
      include: includeOrder,
      orderBy: { createdAt: "desc" }
    });
  }

  async getOne(id: string, user: AuthUser) {
    const order = await this.prisma.order.findUnique({ where: { id }, include: includeOrder });
    if (!order) throw new NotFoundException("Order not found");
    if (user.role === Role.CUSTOMER && order.customerId !== user.id) throw new ForbiddenException();
    if (user.role === Role.COURIER && order.courierId !== user.id) throw new ForbiddenException();
    return order;
  }

  async updateStatus(id: string, user: AuthUser, dto: UpdateStatusDto) {
    const order = await this.getOne(id, user);
    if (user.role === Role.COURIER && order.courierId !== user.id) throw new ForbiddenException();

    const updated = await this.prisma.order.update({
      where: { id },
      data: {
        status: dto.status,
        history: { create: { status: dto.status, comment: dto.comment, changedBy: user.id } }
      },
      include: includeOrder
    });

    await this.notifications.create(order.customerId, "Order status changed", `${updated.trackingNumber}: ${dto.status}`, { orderId: id, status: dto.status });
    return updated;
  }

  async assignCourier(id: string, courierId: string, user: AuthUser) {
    await this.getOne(id, user);
    const courier = await this.prisma.user.findFirst({ where: { id: courierId, role: Role.COURIER, isActive: true } });
    if (!courier) throw new NotFoundException("Courier not found");

    const updated = await this.prisma.order.update({
      where: { id },
      data: {
        courierId,
        status: OrderStatus.ASSIGNED,
        history: { create: { status: OrderStatus.ASSIGNED, changedBy: user.id, comment: "Courier assigned" } }
      },
      include: includeOrder
    });
    await this.notifications.create(courierId, "New assigned delivery", `Order ${updated.trackingNumber} has been assigned to you.`, { orderId: id });
    await this.notifications.create(updated.customerId, "Courier assigned", `Courier ${courier.fullName} will deliver your order.`, { orderId: id });
    return updated;
  }

  async cancel(id: string, user: AuthUser) {
    await this.getOne(id, user);
    return this.updateStatus(id, user, { status: OrderStatus.CANCELLED, comment: "Order cancelled" });
  }
}
