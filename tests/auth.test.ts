import request from "supertest";
import app from "../src/app";

describe("Auth routes", () => {
  it("rejects invalid register payload", async () => {
    const res = await request(app).post("/api/v1/cems/auth/register").send({});
    expect(res.status).toBeGreaterThanOrEqual(400);
  });
});
