import {
  streamText,
  convertToModelMessages,
  toUIMessageStream,
  createUIMessageStreamResponse,
  type UIMessage,
} from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

const deepseek = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY ?? "",
});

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
