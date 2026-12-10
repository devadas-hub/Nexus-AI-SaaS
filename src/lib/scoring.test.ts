import test from "node:test";
import assert from "node:assert/strict";
import { assessThreat } from "./scoring";

const baseline = { sourceIp: "203.0.113.9", protocol: "tcp", destinationPort: 443, failedLogins: 0, bytesSent: 512_000 };

test("baseline traffic receives a low score and monitoring guidance", () => {
  const result = assessThreat(baseline);
  assert.equal(result.riskScore, 0);
  assert.equal(result.severity, "low");
  assert.equal(result.factors.length, 0);
});

test("independent evidence contributes to an explainable capped score", () => {
  const result = assessThreat({ ...baseline, destinationPort: 22, failedLogins: 14, bytesSent: 150_000_000, unusualHour: true, newCountry: true });
  assert.equal(result.riskScore, 100);
  assert.equal(result.severity, "critical");
  assert.deepEqual(result.factors.map((factor) => factor.id), ["auth-burst", "egress-volume", "off-hours", "geo-anomaly", "sensitive-port"]);
  assert.equal(result.recommendations.length, 3);
});

test("invalid ports and protocols are rejected", () => {
  assert.throws(() => assessThreat({ ...baseline, destinationPort: 70000 }), /destinationPort/);
  assert.throws(() => assessThreat({ ...baseline, protocol: "made-up" }), /protocol/);
});

test("negative telemetry values are rejected", () => {
  assert.throws(() => assessThreat({ ...baseline, failedLogins: -1 }), /failedLogins/);
});
