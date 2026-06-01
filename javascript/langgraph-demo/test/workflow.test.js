import test from "node:test";
import assert from "node:assert/strict";
import { buildWorkflow } from "../src/workflow.js";

test("workflow reaches approval with mock data", async () => {
  const app = buildWorkflow();
  const result = await app.invoke({});

  assert.equal(result.prioritizedAlert.package, "lodash");
  assert.equal(result.ciStatus, "passed");
  assert.equal(result.approved, true);
});

