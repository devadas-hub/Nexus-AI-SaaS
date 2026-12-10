export type TelemetryEvent = {
  sourceIp: string;
  destinationIp?: string;
  protocol: string;
  destinationPort: number;
  failedLogins: number;
  bytesSent: number;
  unusualHour?: boolean;
  newCountry?: boolean;
};

export type RiskFactor = { id: string; label: string; points: number; evidence: string };
export type ThreatAssessment = {
  riskScore: number;
  severity: "critical" | "high" | "medium" | "low";
  factors: RiskFactor[];
  recommendations: string[];
};

const allowedProtocols = new Set(["tcp", "udp", "icmp", "http", "https", "ssh", "dns"]);

export function assessThreat(event: TelemetryEvent): ThreatAssessment {
  if (!event || typeof event !== "object") throw new Error("An event object is required.");
  if (typeof event.sourceIp !== "string" || event.sourceIp.trim().length < 3 || event.sourceIp.length > 64) {
    throw new Error("sourceIp must be a non-empty address string.");
  }
  if (typeof event.protocol !== "string" || !allowedProtocols.has(event.protocol.toLowerCase())) {
    throw new Error("protocol must be tcp, udp, icmp, http, https, ssh, or dns.");
  }
  if (!Number.isInteger(event.destinationPort) || event.destinationPort < 1 || event.destinationPort > 65535) {
    throw new Error("destinationPort must be an integer between 1 and 65535.");
  }
  for (const [field, value] of [["failedLogins", event.failedLogins], ["bytesSent", event.bytesSent]] as const) {
    if (!Number.isFinite(value) || value < 0) throw new Error(`${field} must be a non-negative number.`);
  }

  const factors: RiskFactor[] = [];
  if (event.failedLogins >= 10) factors.push({ id: "auth-burst", label: "Credential attack pattern", points: 35, evidence: `${event.failedLogins} failed logins observed` });
  else if (event.failedLogins >= 5) factors.push({ id: "auth-retries", label: "Repeated authentication failures", points: 20, evidence: `${event.failedLogins} failed logins observed` });
  if (event.bytesSent >= 100_000_000) factors.push({ id: "egress-volume", label: "Unusual outbound data volume", points: 30, evidence: `${(event.bytesSent / 1_000_000).toFixed(1)} MB sent` });
  else if (event.bytesSent >= 10_000_000) factors.push({ id: "egress-volume", label: "Elevated outbound data volume", points: 15, evidence: `${(event.bytesSent / 1_000_000).toFixed(1)} MB sent` });
  if (event.unusualHour) factors.push({ id: "off-hours", label: "Off-hours activity", points: 10, evidence: "Connection occurred outside the configured business window" });
  if (event.newCountry) factors.push({ id: "geo-anomaly", label: "First-seen geographic origin", points: 20, evidence: "Source region has not appeared in the recent baseline" });
  if ([22, 23, 445, 3389, 5900].includes(event.destinationPort)) factors.push({ id: "sensitive-port", label: "Sensitive service targeted", points: 15, evidence: `Traffic targets port ${event.destinationPort}` });

  const riskScore = Math.min(100, factors.reduce((total, factor) => total + factor.points, 0));
  const severity: ThreatAssessment["severity"] = riskScore >= 75 ? "critical" : riskScore >= 50 ? "high" : riskScore >= 25 ? "medium" : "low";
  const recommendations = riskScore >= 75
    ? ["Isolate the source at the network edge", "Revoke affected credentials and rotate secrets", "Preserve endpoint and authentication logs for incident review"]
    : riskScore >= 50
      ? ["Apply a temporary source-IP block", "Require step-up authentication for affected accounts", "Review related egress and authentication events"]
      : riskScore >= 25
        ? ["Increase monitoring for this source", "Verify the activity with the asset owner"]
        : ["Continue baseline monitoring", "Retain this event for trend analysis"];

  return { riskScore, severity, factors, recommendations };
}
