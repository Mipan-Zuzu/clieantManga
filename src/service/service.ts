import ky from "ky";

type AiResponse = {
  reply?: string;
  message?: string;
  answer?: string;
  output?: string;
  content?: string;
  text?: string;
  data?:
    | string
    | {
        reply?: string;
        message?: string;
        answer?: string;
        output?: string;
        content?: string;
        text?: string;
      };
  choices?: Array<{
    message?: {
      content?: string;
    };
    text?: string;
  }>;
};

const AI_CHAT_URL = "https://ai.mipandev.my.id/v1/gpt";

function extractReply(payload: AiResponse): string {
  const choice = payload.choices?.[0];

  return (
    payload.reply ??
    payload.message ??
    payload.answer ??
    payload.output ??
    payload.content ??
    payload.text ??
    (typeof payload.data === "string" ? payload.data : undefined) ??
    (typeof payload.data === "object" ? payload.data.reply : undefined) ??
    (typeof payload.data === "object" ? payload.data.message : undefined) ??
    (typeof payload.data === "object" ? payload.data.answer : undefined) ??
    (typeof payload.data === "object" ? payload.data.output : undefined) ??
    (typeof payload.data === "object" ? payload.data.content : undefined) ??
    (typeof payload.data === "object" ? payload.data.text : undefined) ??
    choice?.message?.content ??
    choice?.text ??
    ""
  ).trim();
}

export async function sendChatMessage(message: string): Promise<string> {
  const cleanMessage = message.trim();

  if (!cleanMessage) {
    throw new Error("Pesan tidak boleh kosong.");
  }

  const response = await ky.post(AI_CHAT_URL, {
    json: {
      message: cleanMessage,
    },
    timeout: 20_000,
    retry: {
      limit: 1,
      methods: ["post"],
    },
  });

  const raw = await response.text();

  if (!raw.trim()) {
    throw new Error("Server AI mengembalikan response kosong.");
  }

  try {
    const payload = JSON.parse(raw) as AiResponse;
    const reply = extractReply(payload);

    if (reply) return reply;
  } catch {
  }

  if (raw.trim()) {
    return raw.trim();
  }

  throw new Error("Response AI tidak memiliki isi yang bisa ditampilkan.");
}
