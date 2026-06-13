import { Injectable, NotFoundException } from "@nestjs/common";
import { Role } from "@prisma/client";
import { Expo } from "expo-server-sdk";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../../common/prisma/prisma.service";

@Injectable()
export class NotificationsService {
  private readonly expo = new Expo();

  constructor(private readonly prisma: PrismaService) {}

  findMine(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });
  }

  async create(userId: string, title: string, body: string, metadata?: Record<string, unknown>) {
    const notification = await this.prisma.notification.create({
      data: { userId, title, body, metadata: metadata as Prisma.InputJsonValue }
    });
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (user?.pushToken && Expo.isExpoPushToken(user.pushToken)) {
      await this.expo.sendPushNotificationsAsync([{ to: user.pushToken, title, body, data: metadata }]);
    }
    return notification;
  }

  async notifyManagers(title: string, body: string, metadata?: Record<string, unknown>) {
    const managers = await this.prisma.user.findMany({
      where: { role: { in: [Role.MANAGER, Role.ADMIN] }, isActive: true }
    });
    return Promise.all(managers.map((manager) => this.create(manager.id, title, body, metadata)));
  }

  async markRead(id: string, userId: string) {
    const notification = await this.prisma.notification.findFirst({ where: { id, userId } });
    if (!notification) throw new NotFoundException("Notification not found");
    return this.prisma.notification.update({ where: { id }, data: { isRead: true } });
  }
}
