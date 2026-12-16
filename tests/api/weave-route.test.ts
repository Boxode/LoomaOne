import { NextRequest } from "next/server";
import { afterEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/weave/route";

const originalGeminiKey = process.env.GEMINI_API_KEY;
const originalOpenAiKey = process.env.OPENAI_API_KEY;

afterEach(() => {
  process.env.GEMINI_API_KEY = originalGeminiKey;
  process.env.OPENAI_API_KEY = originalOpenAiKey;
});

function createJsonRequest(body: unknown): NextRequest {
  return new NextRequest("http://localhost:3000/api/weave", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/weave", () => {
  it("returns 400 on invalid JSON body", async () => {
    const req = new NextRequest("http://localhost:3000/api/weave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad-json",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("returns 400 when prompt is missing or too short", async () => {
    const res = await POST(createJsonRequest({ prompt: "a", locale: "es-MX" }));
    expect(res.status).toBe(400);
  });

  it("returns 200 with local semantic synthesis when no AI API keys are set", async () => {
    delete process.env.GEMINI_API_KEY;
    delete process.env.OPENAI_API_KEY;

    const res = await POST(
      createJsonRequest({
        prompt: "Lanzamiento de app educativa con presupuesto Q1",
        locale: "es-MX",
      })
    );
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      source: string;
      example: {
        docs: { fileName: string; lines: string[] };
        sheets: { fileName: string; rows: string[][] };
        slides: { fileName: string; cards: Array<{ title: string }> };
      };
    };
    expect(data.source).toBe("local");
    expect(data.example.docs.fileName).toMatch(/\.ldoc$/);
    expect(data.example.sheets.fileName).toMatch(/\.lsht$/);
    expect(data.example.slides.cards).toHaveLength(3);
  });
});
