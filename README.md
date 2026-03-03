# basic-llm-api-ts

Minimal TypeScript example for calling an LLM (OpenAI Chat Completions API).

Setup

- Create a folder and install dependencies:

```bash
cd basic-llm-api-ts
npm install
```

- Set your API key in the environment:

Windows PowerShell:

```powershell
$env:OPENAI_API_KEY="your_api_key_here"
npm run start -- "Hello from TypeScript LLM"
```

Linux / macOS:

```bash
export OPENAI_API_KEY=your_api_key_here
npm run start -- "Hello from TypeScript LLM"
```

Notes

- The example uses `node-fetch` and a simple CLI. The key is read from `OPENAI_API_KEY`.
- To change model, set the `MODEL` environment variable (default: `gpt-3.5-turbo`).
