export const sampleAlerts = [
  {
    id: "A-1",
    ecosystem: "npm",
    package: "lodash",
    severity: "high",
    summary: "Prototype pollution vulnerability"
  },
  {
    id: "A-2",
    ecosystem: "npm",
    package: "hot-formula-parser",
    severity: "medium",
    summary: "Regex denial of service"
  }
];

export const samplePrs = [
  {
    number: 101,
    title: "build(deps): bump lodash from 4.17.20 to 4.17.21",
    package: "lodash",
    ciStatus: "failed"
  },
  {
    number: 102,
    title: "build(deps): bump hot-formula-parser from 3.0.0 to 4.0.0",
    package: "hot-formula-parser",
    ciStatus: "passed"
  }
];

