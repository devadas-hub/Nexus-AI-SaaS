# Sentinel/AI — Explainable Threat Intelligence

Sentinel/AI is an academic cybersecurity capstone demonstrating how network telemetry can be validated, scored with transparent heuristic rules, and presented for human review. The project pairs a responsive analyst dashboard with a typed JSON analysis API and a tested, deterministic scoring engine.

> **Academic prototype:** Dashboard sample events and summary figures are synthetic. The rules engine is a teaching example, not a production intrusion-detection system. It does not ingest live traffic, authenticate users, block network connections, or replace professional security tools and incident response.

## Capstone overview

**Problem:** Security alerts can be difficult to prioritize and explain. This prototype demonstrates an inspectable alternative: each assessment identifies the evidence, weighted factors, score, severity, and suggested next steps.

**Research questions to explore:** How do transparent weighted rules affect analyst interpretability? How do score thresholds and telemetry baselines affect false positives and false negatives? How does class imbalance change measured precision and recall?

**Learning outcomes:** Build an API-backed dashboard; validate untrusted JSON; implement explainable risk scoring; verify behavior with unit and endpoint tests; package a web application with Docker; and report model limitations clearly.

## Features

- Responsive security operations dashboard with search, severity filters, risk indicators, and event investigation details.
- Telemetry analysis endpoint returning a bounded risk score, severity, evidence factors, recommended review actions, and timestamp.
- Rule signals for repeated failed logins, unusual outbound volume, off-hours access, first-seen geographic origin, and sensitive destination ports.
- CSV export of the currently filtered demonstration event list.
- Synthetic sample events clearly distinguished from live analysis results.
- Deterministic unit and API endpoint tests.
- Existing Docker and PostgreSQL Compose configuration retained for the original project environment.

## Architecture

- **Web:** Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide icons.
- **Analysis:** `POST /api/analyze` validates telemetry and calls a pure TypeScript scoring function.
- **Health:** `GET /api/health` returns service status and a timestamp.
- **Scoring:** `src/lib/scoring.ts` contains input checks, weighted detection factors, score caps, severity thresholds, and review recommendations.
- **Tests:** Node test runner through `tsx`; coverage includes scoring rules, validation, and API responses.
- **Deployment:** Docker multi-stage build and existing Compose/PostgreSQL setup.

## Run locally

Install the dependencies and start the Next.js development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The interactive console is at `/dashboard`; platform capabilities are at `/features`.

### Analyze a telemetry event

```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"sourceIp":"203.0.113.9","protocol":"ssh","destinationPort":22,"failedLogins":12,"bytesSent":1500000,"unusualHour":true,"newCountry":false}'
```

A successful response contains `assessment.riskScore`, `assessment.severity`, `assessment.factors`, `assessment.recommendations`, and `analyzedAt`. Invalid telemetry returns HTTP 400 with an explanatory error.

## Test and build

```bash
npm test
npx tsc --noEmit
npm run build
```

## Docker

Build the image from the repository root:

```bash
docker build -t sentinel-ai .
```

The existing Compose stack includes PostgreSQL for the prior Nexus AI data model; the Sentinel demonstration's scoring endpoint does not require a database.

## Scoring model

Each enabled rule contributes a fixed weight to a total capped at 100. Severity bands are low (0–24), medium (25–49), high (50–74), and critical (75–100). Thresholds and weights are intentionally simple and inspectable, not trained or calibrated on a validated real-world dataset. `src/lib/scoring.test.ts` captures expected score behavior and validation constraints.

For a research submission, evaluate a labeled, appropriately licensed dataset using a documented train/test split, precision, recall, F1, confusion matrix, calibration, and false-positive analysis. Do not describe the synthetic dashboard or illustrative thresholds as measured production performance.

## Responsible-use boundaries

- Use only data you own or are authorized to analyze.
- Do not send credentials, personal data, or real production logs to the demonstration interface.
- Treat all example recommendations as educational guidance, not automatic response instructions.
- Validate detection quality and conduct a privacy/security review before any real-world deployment.

## Suggested presentation

1. State the detection and interpretability problem, project scope, and research questions.
2. Trace a sample telemetry request through validation, rule evaluation, and explainable output.
3. Demonstrate dashboard filtering, event investigation, and CSV export using the synthetic sample dataset.
4. Review test cases, edge cases, score thresholds, and system limitations.
5. Present a reproducible evaluation plan and responsible future work, such as licensed datasets and calibrated anomaly-detection baselines.
