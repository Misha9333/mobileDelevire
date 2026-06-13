import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";

@Injectable()
export class StatisticsService {
  constructor(private readonly prisma: PrismaService) {}

  async orders() {
    const grouped = await this.prisma.order.groupBy({ by: ["status"], _count: { _all: true } });
    const total = await this.prisma.order.count();
    return { total, byStatus: grouped.map((row) => ({ status: row.status, count: row._count._all })) };
  }

  async users() {
    const grouped = await this.prisma.user.groupBy({ by: ["role"], _count: { _all: true } });
    return grouped.map((row) => ({ role: row.role, count: row._count._all }));
  }

  async revenue() {
    const aggregate = await this.prisma.payment.aggregate({ _sum: { amount: true }, _count: { _all: true } });
    return {
      paidOrders: aggregate._count._all,
      revenue: aggregate._sum.amount ?? 0,
      currency: "RUB"
    };
  }
}
