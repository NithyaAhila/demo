import { buildWorkflow } from "./workflow.js";

const app = buildWorkflow();
const result = await app.invoke({});

console.log("LangGraph demo result:");
console.log(JSON.stringify(result, null, 2));

