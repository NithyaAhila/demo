# LangGraph Security Workflow Demo

Simple local demo of this flow:

`scan_alerts -> prioritize -> find_pr -> review_pr -> check_ci -> fix_ci -> approval`

## Quick run

```zsh
cd /Users/nithyasivakumar/Personal/AI/demo/javascript/langgraph-demo
npm install
npm start
npm test
```

## Optional: use GitHub Models (Copilot-compatible)

```zsh
export USE_LLM=1
export GITHUB_TOKEN=your_github_token
export MODEL=gpt-4o-mini
npm start
```

If `USE_LLM` is not enabled (or token missing), the demo uses mock LLM responses.

