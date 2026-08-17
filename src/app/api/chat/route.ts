import {
  streamText,
  convertToModelMessages,
  toUIMessageStream,
  createUIMessageStreamResponse,
  type UIMessage,
} from "ai";
import { deepseek } from "@ai-sdk/deepseek";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: deepseek("deepseek-chat"),
    system: "你是一个简洁友好的中文助手。",
    messages: await convertToModelMessages(messages),
  });

  const uiStream = toUIMessageStream({ stream: result.stream });
  return createUIMessageStreamResponse({ stream: uiStream });
}
