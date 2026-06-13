import { Role } from "@prisma/client";
import { RolesGuard } from "./common/guards/roles.guard";

describe("RolesGuard", () => {
  it("allows handlers without role metadata", async () => {
    const guard = new RolesGuard({ getAllAndOverride: () => undefined } as never);
    expect(guard.canActivate({ getHandler: jest.fn(), getClass: jest.fn(), switchToHttp: jest.fn() } as never)).toBe(true);
  });

  it("rejects a user with a wrong role", () => {
    const guard = new RolesGuard({ getAllAndOverride: () => [Role.ADMIN] } as never);
    expect(() =>
      guard.canActivate({
        getHandler: jest.fn(),
        getClass: jest.fn(),
        switchToHttp: () => ({ getRequest: () => ({ user: { role: Role.CUSTOMER } }) })
      } as never)
    ).toThrow("Insufficient role permissions");
  });
});
