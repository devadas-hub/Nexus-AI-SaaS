import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "./route";

test("analysis endpoint returns an explainable threat assessment", async () => {
  const response = await POST(new Request("http://localhost/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sourceIp: "203.0.113.5", protocol: "ssh", destinationPort: 22, failedLogins: 11, bytesSent: 200, unusualHour: true }) }));
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.assessment.severity, "high");
  assert.ok(body.assessment.factors.some((factor: { id: string }) => factor.id === "auth-burst"));
  assert.ok(body.analyzedAt);
});

test("analysis endpoint returns a client error for invalid telemetry", async () => {
  const response = await POST(new Request("http://localhost/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sourceIp: "", protocol: "tcp", destinationPort: 22, failedLogins: 0, bytesSent: 0 }) }));
  assert.equal(response.status, 400);
  assert.ok((await response.json()).error);
});
