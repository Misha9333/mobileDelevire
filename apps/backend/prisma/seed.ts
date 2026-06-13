import { PrismaClient, Role, OrderStatus, PaymentStatus } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function upsertUser(email: string, role: Role, fullName: string, phone: string) {
  const passwordHash = await bcrypt.hash("Password123!", 10);
  return prisma.user.upsert({
    where: { email },
    update: { role, fullName, phone, isActive: true },
    create: {
      email,
      passwordHash,
      role,
      fullName,
      phone,
      customerProfile: role === Role.CUSTOMER ? { create: {} } : undefined,
      courierProfile: role === Role.COURIER ? { create: { vehicleType: "car", licensePlate: "A100AA" } } : undefined
    }
  });
}

async function main() {
  for (const [code, title, sortOrder] of [
    [OrderStatus.CREATED, "Created", 10],
    [OrderStatus.CONFIRMED, "Confirmed", 20],
    [OrderStatus.ASSIGNED, "Assigned", 30],
    [OrderStatus.ACCEPTED, "Accepted", 40],
    [OrderStatus.PICKED_UP, "Picked up", 50],
    [OrderStatus.IN_TRANSIT, "In transit", 60],
    [OrderStatus.DELIVERED, "Delivered", 70],
    [OrderStatus.CANCELLED, "Cancelled", 80]
  ] as const) {
    await prisma.orderStatusRef.upsert({
      where: { code },
      update: { title, sortOrder },
      create: { code, title, sortOrder }
    });
  }

  const admin = await upsertUser("admin@delivery.local", Role.ADMIN, "System Administrator", "+79990000001");
  await upsertUser("manager@delivery.local", Role.MANAGER, "Delivery Manager", "+79990000002");
  const courier = await upsertUser("courier@delivery.local", Role.COURIER, "Courier Ivan", "+79990000003");
  const customer = await upsertUser("customer@delivery.local", Role.CUSTOMER, "Customer Anna", "+79990000004");

  const pickup = await prisma.deliveryAddress.create({
    data: {
      label: "Sender office",
      city: "Moscow",
      street: "Tverskaya",
      house: "1",
      latitude: 55.757,
      longitude: 37.615
    }
  });

  const dropoff = await prisma.deliveryAddress.create({
    data: {
      label: "Receiver home",
      city: "Moscow",
      street: "Arbat",
      house: "10",
      apartment: "24",
      latitude: 55.752,
      longitude: 37.592
    }
  });

  const order = await prisma.order.create({
    data: {
      trackingNumber: `DLV-${Date.now()}`,
      customerId: customer.id,
      courierId: courier.id,
      pickupAddressId: pickup.id,
      dropoffAddressId: dropoff.id,
      status: OrderStatus.ASSIGNED,
      cargoDescription: "Documents package",
      cargoWeightKg: 0.5,
      declaredValue: 1000,
      deliveryPrice: 450,
      history: {
        create: [
          { status: OrderStatus.CREATED, changedBy: customer.id, comment: "Seed order created" },
          { status: OrderStatus.ASSIGNED, changedBy: admin.id, comment: "Courier assigned" }
        ]
      },
      payment: {
        create: {
          amount: 450,
          status: PaymentStatus.PENDING
        }
      }
    }
  });

  await prisma.notification.createMany({
    data: [
      { userId: customer.id, title: "Order created", body: `Tracking number: ${order.trackingNumber}` },
      { userId: courier.id, title: "Order assigned", body: "Open My deliveries to see the route." },
      { userId: admin.id, title: "Seed complete", body: "Demo users and one order are ready." }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
