import request from "supertest";
import { buildApp } from "@/app";

const shouldRun = process.env.RUN_INTEGRATION_TESTS === "1";

describe("Auth (integration)", () => {
  if (!shouldRun) {
    it.skip("integration tests disabled (set RUN_INTEGRATION_TESTS=1)", () => {});
    return;
  }

  it("register -> login -> me", async () => {
    const app = buildApp();
    await app.ready();

    const register = await request(app.server)
      .post("/auth/register")
      .send({ email: "a@a.com", password: "password123", name: "Renan", orgName: "ConstroMax" })
      .expect(201);

    expect(register.body.token).toBeTruthy();
    expect(register.body.user.email).toBe("a@a.com");

    const login = await request(app.server)
      .post("/auth/login")
      .send({ email: "a@a.com", password: "password123" })
      .expect(200);

    const me = await request(app.server).get("/auth/me").set("Authorization", `Bearer ${login.body.token}`).expect(200);
    expect(me.body.user.email).toBe("a@a.com");

    await app.close();
  });
});

