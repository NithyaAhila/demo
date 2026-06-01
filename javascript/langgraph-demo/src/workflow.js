import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { askLlm } from "./llm.js";
import { sampleAlerts, samplePrs } from "./fixtures.js";

const severityRank = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1
};

export const WorkflowState = Annotation.Root({
  alerts: Annotation(),
  prioritizedAlert: Annotation(),
  pr: Annotation(),
  review: Annotation(),
  ciStatus: Annotation(),
  fix: Annotation(),
  approved: Annotation()
});

async function scanAlerts(state) {
  return { alerts: state.alerts?.length ? state.alerts : sampleAlerts };
}

async function prioritize(state) {
  const top = [...state.alerts].sort(
    (a, b) => (severityRank[b.severity] || 0) - (severityRank[a.severity] || 0)
  )[0];
  return { prioritizedAlert: top };
}

async function findPr(state) {
  const pr = samplePrs.find((p) => p.package === state.prioritizedAlert.package) || null;
  return { pr };
}

async function reviewPr(state) {
  if (!state.pr) {
    return { review: "No matching PR found." };
  }

  const prompt = [
    `Alert: ${state.prioritizedAlert.package} (${state.prioritizedAlert.severity})`,
    `PR: #${state.pr.number} - ${state.pr.title}`,
    "Give a one-line review recommendation."
  ].join("\n");

  const review = await askLlm(prompt);
  return { review };
}

async function checkCi(state) {
  return { ciStatus: state.pr?.ciStatus || "missing" };
}

async function fixCi(state) {
  if (state.ciStatus === "passed") {
    return { fix: "No CI fixes needed." };
  }

  const fix = await askLlm(
    `CI status is ${state.ciStatus} for PR #${state.pr?.number}. Give one concrete fix step.`
  );

  // Demo behavior: after proposing a fix, CI passes.
  return { fix, ciStatus: "passed" };
}

async function approval(state) {
  const approved = Boolean(state.pr && state.review && state.ciStatus === "passed");
  return { approved };
}

export function buildWorkflow() {
  return new StateGraph(WorkflowState)
    .addNode("scan_alerts", scanAlerts)
    .addNode("prioritize", prioritize)
    .addNode("find_pr", findPr)
    .addNode("review_pr", reviewPr)
    .addNode("check_ci", checkCi)
    .addNode("fix_ci", fixCi)
    .addNode("approval", approval)
    .addEdge(START, "scan_alerts")
    .addEdge("scan_alerts", "prioritize")
    .addEdge("prioritize", "find_pr")
    .addEdge("find_pr", "review_pr")
    .addEdge("review_pr", "check_ci")
    .addEdge("check_ci", "fix_ci")
    .addEdge("fix_ci", "approval")
    .addEdge("approval", END)
    .compile();
}

