import { Injectable, NotFoundException } from "@nestjs/common";
import { Role } from "@prisma/client";
import { PrismaService } from "../../common/prisma/prisma.service";
import { UpdateUserDto } from "./dto/update-user.dto";

const safeUserSelect = {
  id: true,
  email: true,
  fullName: true,
  phone: true,
  role: true,
  isActive: true,
  pushToken: true,
  createdAt: true,
  updatedAt: true
};

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({
      select: safeUserSelect,
      orderBy: { createdAt: "desc" }
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id }, select: safeUserSelect });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);
    const user = await this.prisma.user.update({
      where: { id },
      data: dto,
      select: safeUserSelect
    });
    if (dto.role === Role.COURIER) {
      await this.prisma.courier.upsert({ where: { userId: id }, update: {}, create: { userId: id } });
    }
    if (dto.role === Role.CUSTOMER) {
      await this.prisma.customer.upsert({ where: { userId: id }, update: {}, create: { userId: id } });
    }
    return user;
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.user.update({ where: { id }, data: { isActive: false } });
    return { success: true };
  }
}
