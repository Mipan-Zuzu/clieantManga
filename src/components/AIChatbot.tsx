import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { marked } from "marked";
import { Bot, Send, X } from "lucide-react";
import { sendChatMessage } from "../service/service";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  text: string;
  typing?: boolean;
};

const proactiveMessages = [
  "APA YANG KAMU MAU TAU DARI PORTOFOLIO INI?",
  "MASA LIHAT-LIHAT AJA. TANYA DONG, TANYA.",
  "SISTEM KU LEBIH CEPAT DIBANDING KOMPUTER BIASA.",
];

const initialMessage: ChatMessage = {
  id: 0,
  role: "assistant",
  text: "Aku siap. Tanya soal project, journey, skill, tech, experience, atau cara kerja di balik portfolio ini.",
};

function sanitizeHtml(html: string): string {
  const parser = new DOMParser();
  const document = parser.parseFromString(html, "text/html");

  document
    .querySelectorAll("script, iframe, object, embed, form, style, link")
    .forEach((element) => element.remove());

  document.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();

      if (
        name.startsWith("on") ||
        ((name === "href" || name === "src" || name === "action") &&
          /^(javascript|data|vbscript):/i.test(value))
      ) {
        element.removeAttribute(attribute.name);
      }
    });
  });

  return document.body.innerHTML;
}

function renderMarkdown(markdown: string): string {
  const html = marked.parse(markdown, {
    gfm: true,
    breaks: true,
  });

  return sanitizeHtml(typeof html === "string" ? html : "");
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [loading, setLoading] = useState(false);
  const [proactiveIndex, setProactiveIndex] = useState(-1);
  const [showProactive, setShowProactive] = useState(false);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let hideTimer: number | undefined;

    const interval = window.setInterval(() => {
      setProactiveIndex((current) => (current + 1) % proactiveMessages.length);
      setShowProactive(true);

      if (hideTimer) {
        window.clearTimeout(hideTimer);
      }

      hideTimer = window.setTimeout(() => {
        setShowProactive(false);
      }, 2700);
    }, 5000);

    return () => {
      window.clearInterval(interval);
      if (hideTimer) {
        window.clearTimeout(hideTimer);
      }
    };
  }, []);

  useEffect(() => {
    if (open) {
      setShowProactive(false);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    const container = messagesRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const typeAssistantMessage = async (id: number, reply: string) => {
    const chars = Array.from(reply);
    let currentText = "";

    for (let index = 0; index < chars.length; index += 2) {
      currentText += chars.slice(index, index + 2).join("");

      setMessages((current) =>
        current.map((message) =>
          message.id === id
            ? { ...message, text: currentText, typing: true }
            : message,
        ),
      );

      await sleep(22);
    }

    setMessages((current) =>
      current.map((message) =>
        message.id === id
          ? { ...message, text: reply, typing: false }
          : message,
      ),
    );
  };

  const sendMessage = async (event?: FormEvent) => {
    event?.preventDefault();

    const text = draft.trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: "user",
      text,
    };

    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setLoading(true);

    try {
      const reply = await sendChatMessage(text);
      const assistantId = nextId.current++;

      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: "assistant",
          text: "",
          typing: true,
        },
      ]);

      await typeAssistantMessage(assistantId, reply);
    } catch (error) {
      const detail =
        error instanceof Error
          ? error.message
          : "Gagal menghubungi service AI.";

      const assistantId = nextId.current++;

      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: "assistant",
          text: `Koneksi AI belum siap. ${detail} Pastikan endpoint /api/gpt tersedia di server yang melayani portfolio ini.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && showProactive && (
        <div
          className="ai-chat-proactive"
          role="status"
          aria-live="polite"
        >
          <span className="ai-chat-proactive-tag">AI / 001</span>
          <strong>{proactiveMessages[proactiveIndex]}</strong>
        </div>
      )}

      {open && (
        <section
          className="ai-chat-window"
          aria-label="Portfolio AI chatbot"
        >
          <header className="ai-chat-header">
            <div className="ai-chat-heading">
               <img
            src="/aiChatbot.gif"
            alt=""
            width={50}
            aria-hidden="true"
          />
              <div>
                <span>PORTFOLIO AI</span>
                <strong>ASK THE SYSTEM</strong>
              </div>
            </div>

            <button
              className="ai-chat-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup chat"
            >
              <X size={18} />
            </button>
          </header>

          <div
            ref={messagesRef}
            className="ai-chat-messages"
            aria-live="polite"
          >
            {messages.map((message) => (
              <article
                key={message.id}
                className={`ai-chat-message ai-chat-message--${message.role}`}
              >
                <span>
                  {message.role === "assistant" ? "AI" : "YOU"}
                </span>

                {message.role === "assistant" ? (
                  <div
                    className={`ai-chat-message-content${
                      message.typing ? " is-typing" : ""
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdown(message.text),
                    }}
                  />
                ) : (
                  <p>{message.text}</p>
                )}
              </article>
            ))}

            {loading && messages[messages.length - 1]?.role !== "assistant" && (
              <article className="ai-chat-message ai-chat-message--assistant">
                <span>AI</span>
                <p className="ai-chat-typing">
                  THINKING<span>.</span><span>.</span><span>.</span>
                </p>
              </article>
            )}
          </div>

          <form className="ai-chat-form" onSubmit={sendMessage}>
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="TANYA TENTANG PORTFOLIO..."
              aria-label="Pesan ke portfolio AI"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              aria-label="Kirim pesan"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}

      <button
        className={`ai-chat-launcher${open ? " is-open" : ""}`}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Tutup portfolio AI" : "Buka portfolio AI"}
        aria-expanded={open}
      >
        {open ? (
          <X size={23} strokeWidth={2.3} />
        ) : (
          <img
            src="/aiChatbot.gif"
            alt=""
            aria-hidden="true"
          />
        )}

        <span>AI</span>
      </button>
    </>
  );
}
