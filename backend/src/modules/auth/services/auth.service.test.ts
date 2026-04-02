import { AuthService } from "@/modules/auth/services/auth.service";
import { AppError } from "@/shared/errors/AppError";

function makeAppMock() {
  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    org: {
      create: jest.fn(),
    },
    orgMember: {
      findFirst: jest.fn(),
    },
    $transaction: jest.fn(),
  } as any;

  const jwt = {
    sign: jest.fn(() => "token"),
  } as any;

  return { prisma, jwt };
}

describe("AuthService (unit)", () => {
  it("login falha com credenciais inválidas", async () => {
    const app = makeAppMock();
    app.prisma.user.findUnique.mockResolvedValue(null);

    const svc = new AuthService(app as any);
    await expect(svc.login({ email: "x@x.com", password: "123" })).rejects.toBeInstanceOf(AppError);
  });
});

