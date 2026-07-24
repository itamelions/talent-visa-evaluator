import { NextResponse } from "next/server";
import { getField } from "@/fields/registry";
import {
  scanAndSanitize,
  validateRequest,
  checkRateLimit,
  getClientIp,
} from "@/lib/security";
import type { Answers } from "@/types";

const PROVIDERS = {
  claude: {
    defaultModel: "claude-sonnet-4-20250514",
    buildRequest: (
      model: string,
      systemPrompt: string,
      userMessage: string,
      apiKey: string
    ) => ({
      url: "https://api.anthropic.com/v1/messages",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 3000,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }],
      }),
    }),
    parseResponse: (data: {
      content?: { text?: string }[];
      error?: { message: string };
    }) => {
      if (data.error) throw new Error(data.error.message);
      return (
        data.content?.map((b) => b.text || "").join("") ||
        "No response received."
      );
    },
  },

  deepseek: {
    defaultModel: "deepseek-chat",
    buildRequest: (
      model: string,
      systemPrompt: string,
      userMessage: string,
      apiKey: string
    ) => ({
      url: "https://api.deepseek.com/v1/chat/completions",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 3000,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    }),
    parseResponse: (data: {
      choices?: { message?: { content?: string } }[];
      error?: { message: string };
    }) => {
      if (data.error) throw new Error(data.error.message);
      return data.choices?.[0]?.message?.content || "No response received.";
    },
  },

  openai: {
    defaultModel: "gpt-4o",
    buildRequest: (
      model: string,
      systemPrompt: string,
      userMessage: string,
      apiKey: string
    ) => ({
      url: "https://api.openai.com/v1/chat/completions",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 3000,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
      }),
    }),
    parseResponse: (data: {
      choices?: { message?: { content?: string } }[];
      error?: { message: string };
    }) => {
      if (data.error) throw new Error(data.error.message);
      return data.choices?.[0]?.message?.content || "No response received.";
    },
  },
} as const;

type ProviderKey = keyof typeof PROVIDERS;

function getProviderConfig(provider: string) {
  const key = provider.toLowerCase() as ProviderKey;
  const config = PROVIDERS[key];
  if (!config) throw new Error(`Unknown provider: ${provider}`);
  return { key, config };
}

function getApiKey(provider: ProviderKey) {
  const envKey =
    provider === "claude"
      ? "ANTHROPIC_API_KEY"
      : provider === "deepseek"
        ? "DEEPSEEK_API_KEY"
        : "OPENAI_API_KEY";

  const apiKey = process.env[envKey];
  if (!apiKey || apiKey.startsWith("sk-...") || apiKey.trim() === "") {
    throw new Error(
      `Missing ${envKey} environment variable. Set it in your .env file.`
    );
  }
  return apiKey;
}

function buildCandidateData(
  fieldName: string,
  profilingAnswers: Record<string, string>,
  questionAnswers: Answers,
  injectionFlags: string[]
) {
  const profileBlock = Object.entries(profilingAnswers)
    .map(([key, value]) => `  <profile-item id="${key}">${value}</profile-item>`)
    .join("\n");

  const questionBlocks = Object.entries(questionAnswers)
    .map(([id, raw]) => {
      const { sanitized, flags } = scanAndSanitize(raw);
      injectionFlags.push(...flags);
      return `<answer id="${id}">${sanitized}</answer>`;
    })
    .join("\n\n");

  return `<field>${fieldName}</field>

<career_profile>
${profileBlock}
</career_profile>

<candidate_answers>
${questionBlocks}
</candidate_answers>`;
}

function stripAnsiCodes(text: string): string {
  return text
    .replace(/\x1b\[[0-9;]*[a-zA-Z]/g, "")
    .replace(/\x1b\[[0-9;]*[ut]/gi, "")
    .replace(/\x07/g, "");
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);

  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfter) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { fieldId, profilingAnswers, questionAnswers } = body as {
    fieldId?: string;
    profilingAnswers?: Record<string, string>;
    questionAnswers?: Answers;
  };

  if (!fieldId || typeof fieldId !== "string") {
    return NextResponse.json({ error: "Missing fieldId" }, { status: 400 });
  }

  const field = getField(fieldId);
  if (!field) {
    return NextResponse.json(
      { error: `Unknown field: ${fieldId}` },
      { status: 400 }
    );
  }

  const answers = questionAnswers || {};
  const profiling = profilingAnswers || {};

  const validErr = validateRequest(answers as Record<string, unknown>);
  if (validErr) {
    return NextResponse.json({ error: validErr }, { status: 400 });
  }

  if (Object.keys(profiling).length === 0) {
    return NextResponse.json(
      { error: "Missing profiling answers" },
      { status: 400 }
    );
  }

  try {
    const provider = (process.env.EVAL_PROVIDER || "claude").toLowerCase();
    const { key: providerKey, config } = getProviderConfig(provider);

    const apiKey = getApiKey(providerKey);
    const model = process.env.EVAL_MODEL || config.defaultModel;

    const injectionFlags: string[] = [];
    const candidateData = buildCandidateData(
      field.name,
      profiling,
      answers,
      injectionFlags
    );

    const userMessage = `${candidateData}

Please evaluate this candidate against BOTH the Exceptional Talent and Exceptional Promise routes, then provide your full dual evaluation report.`;

    const { url, headers, body: reqBody } = config.buildRequest(
      model,
      field.systemPrompt,
      userMessage,
      apiKey
    );

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: reqBody,
    });

    const data = await response.json();

    if (!response.ok) {
      const errMsg =
        (data as { error?: { message?: string } }).error?.message ||
        `Provider returned HTTP ${response.status}`;
      return NextResponse.json({ error: errMsg }, { status: response.status });
    }

    const text = stripAnsiCodes(config.parseResponse(data));
    return NextResponse.json({ report: text });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
