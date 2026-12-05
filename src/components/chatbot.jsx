import API_URL from "../api";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  Trash2,
  ArrowRight,
  LoaderCircle,
  MessageCircle,
  ShieldAlert,
  Phone,
  LockKeyhole
} from "lucide-react";

const API_URL = "https://breakthehook-1.onrender.com";

const suggestions = [
  {
    icon: ShieldAlert,
    title: "Digital Arrest Scam",
    question: "Someone called claiming to be a police officer and threatening digital arrest. What should I do?"
  },
  {
    icon: Phone,
    title: "AI Voice Cloning",
    question: "Can scammers clone someone's voice using AI to impersonate my family?"
  },
  {
    icon: LockKeyhole,
    title: "OTP & UPI Fraud",
    question: "I accidentally shared an OTP with someone. What should I do immediately?"
  },
  {
    icon: ShieldCheck,
    title: "Report Cybercrime",
    question: "How can I report an online payment fraud in India?"
  }
];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your BreakTheHook AI Assistant. 🛡️\n\nI'm here to help you understand suspicious messages, online scams, AI-powered fraud and cyber safety.\n\nWhat's happening? Tell me about it, and we'll figure out the safest next step together."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text = input) => {
    const trimmed = text.trim();

    if (!trimmed || loading) return;

    const updatedMessages = [
      ...messages,
      {
        role: "user",
        content: trimmed
      }
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((item) => item.role === "user" || item.role === "assistant")
            .slice(-20)
            .map(({ role, content }) => ({ role, content }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The assistant could not respond.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply
        }
      ]);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the assistant. Please check that the backend is running."
          : err.message
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearChat = () => {
    if (loading) return;

    setMessages([
      {
        role: "assistant",
        content:
          "New conversation started! 👋\n\nI'm here to help you stay safe online. What would you like to know?"
      }
    ]);

    setError("");
    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="bh-chat-page">
      <style>{`
        .bh-chat-page {
          min-height: 100vh;
          padding: 115px 20px 45px;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(113, 65, 190, 0.16), transparent 55%),
            #0b0813;
          color: #f6f1ff;
          box-sizing: border-box;
        }

        .bh-chat-container {
          width: 100%;
          max-width: 950px;
          margin: 0 auto;
        }

        .bh-chat-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .bh-chat-heading .bh-chat-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #c4a6ff;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .bh-chat-heading h1 {
          font-size: clamp(30px, 5vw, 46px);
          letter-spacing: -1.5px;
          margin: 0 0 12px;
        }

        .bh-chat-heading p {
          color: #a69bbd;
          font-size: 14px;
          line-height: 1.7;
          max-width: 580px;
          margin: auto;
        }

        .bh-chat-window {
          border: 1px solid rgba(177, 140, 255, 0.19);
          background: rgba(19, 14, 31, 0.94);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 90px rgba(0, 0, 0, 0.3);
        }

        .bh-chat-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 17px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.018);
        }

        .bh-chat-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bh-chat-avatar {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          background: linear-gradient(135deg, #8253d8, #4f2d91);
          color: white;
        }

        .bh-chat-brand strong {
          display: block;
          font-size: 14px;
        }

        .bh-chat-online {
          color: #56d6a0;
          font-size: 11px;
          margin-top: 5px;
        }

        .bh-chat-clear {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 12px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 9px;
          background: transparent;
          color: #b7abc9;
          cursor: pointer;
          font-size: 12px;
        }

        .bh-chat-clear:hover {
          background: rgba(255,255,255,0.06);
          color: white;
        }

        .bh-chat-messages {
          height: 450px;
          overflow-y: auto;
          padding: 25px 20px;
          display: flex;
          flex-direction: column;
          gap: 22px;
          scrollbar-width: thin;
          scrollbar-color: #554071 transparent;
        }

        .bh-message {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          max-width: 88%;
        }

        .bh-message.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .bh-message-icon {
          width: 33px;
          height: 33px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: rgba(147, 105, 225, 0.18);
          color: #c6a8ff;
        }

        .bh-message.user .bh-message-icon {
          background: rgba(255,255,255,0.09);
          color: #eee6ff;
        }

        .bh-message-bubble {
          padding: 13px 16px;
          border-radius: 4px 15px 15px 15px;
          background: rgba(255,255,255,0.055);
          border: 1px solid rgba(255,255,255,0.065);
          color: #e5def1;
          font-size: 13px;
          line-height: 1.75;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .bh-message.user .bh-message-bubble {
          background: linear-gradient(135deg, #6840ae, #503184);
          border-color: rgba(188,155,255,0.22);
          color: white;
          border-radius: 15px 4px 15px 15px;
        }

        .bh-typing {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 6px 3px;
        }

        .bh-typing span {
          width: 7px;
          height: 7px;
          background: #bd9bff;
          border-radius: 50%;
          animation: bhTyping 1s infinite ease-in-out;
        }

        .bh-typing span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .bh-typing span:nth-child(3) {
          animation-delay: 0.3s;
        }

        @keyframes bhTyping {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        .bh-chat-suggestions {
          padding: 0 20px 20px;
        }

        .bh-chat-suggestions h4 {
          color: #a99cbe;
          font-size: 11px;
          letter-spacing: 1px;
          margin: 0 0 12px;
          text-transform: uppercase;
        }

        .bh-suggestion-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .bh-suggestion {
          display: flex;
          align-items: center;
          gap: 11px;
          text-align: left;
          padding: 13px;
          border-radius: 12px;
          border: 1px solid rgba(177,140,255,0.13);
          background: rgba(255,255,255,0.025);
          color: #cbb9e9;
          cursor: pointer;
          transition: 0.2s;
        }

        .bh-suggestion:hover {
          border-color: rgba(177,140,255,0.5);
          background: rgba(130,83,216,0.12);
          transform: translateY(-2px);
        }

        .bh-suggestion strong {
          display: block;
          color: #e7def5;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .bh-suggestion span {
          display: block;
          color: #9b90ad;
          font-size: 10px;
          line-height: 1.4;
        }

        .bh-chat-input-area {
          padding: 17px 20px 20px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }

        .bh-chat-input-box {
          display: flex;
          align-items: flex-end;
          gap: 10px;
          border: 1px solid rgba(177,140,255,0.25);
          background: rgba(255,255,255,0.035);
          padding: 9px 10px 9px 15px;
          border-radius: 13px;
          transition: border-color 0.2s;
        }

        .bh-chat-input-box:focus-within {
          border-color: #a77aff;
        }

        .bh-chat-input-box textarea {
          flex: 1;
          min-width: 0;
          min-height: 35px;
          max-height: 110px;
          resize: none;
          border: none;
          outline: none;
          background: transparent;
          color: white;
          font-family: inherit;
          font-size: 13px;
          line-height: 1.6;
          padding: 7px 0;
        }

        .bh-chat-input-box textarea::placeholder {
          color: #81758f;
        }

        .bh-chat-send {
          width: 39px;
          height: 39px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #9c6cf0, #7041bd);
          color: white;
          cursor: pointer;
        }

        .bh-chat-send:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .bh-chat-note {
          text-align: center;
          color: #81758f;
          font-size: 10px;
          margin: 12px 0 0;
          line-height: 1.6;
        }

        .bh-chat-error {
          color: #ff8491;
          font-size: 12px;
          margin: 0 0 12px;
        }

        @media(max-width: 600px) {
          .bh-chat-page {
            padding: 95px 12px 30px;
          }

          .bh-chat-messages {
            height: 430px;
            padding: 20px 13px;
          }

          .bh-message {
            max-width: 95%;
          }

          .bh-suggestion-grid {
            grid-template-columns: 1fr;
          }

          .bh-chat-topbar {
            padding: 13px;
          }

          .bh-chat-suggestions {
            padding: 0 13px 16px;
          }

          .bh-chat-input-area {
            padding: 13px;
          }
        }
      `}</style>

      <div className="bh-chat-container">
        <motion.div
          className="bh-chat-heading"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bh-chat-label">
            <Sparkles size={14} />
            YOUR CYBER SAFETY COMPANION
          </div>

          <h1>
            Meet your <span style={{ color: "#b18aff" }}>AI Assistant.</span>
          </h1>

          <p>
            Confused about a suspicious call, message or online transaction?
            Ask anything. Get calm, practical cyber-safety guidance.
          </p>
        </motion.div>

        <motion.div
          className="bh-chat-window"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="bh-chat-topbar">
            <div className="bh-chat-brand">
              <div className="bh-chat-avatar">
                <Bot size={22} />
              </div>
              <div>
                <strong>BreakTheHook AI</strong>
                <div className="bh-chat-online">
                  ● AI assistant
                </div>
              </div>
            </div>

            <button className="bh-chat-clear" onClick={clearChat}>
              <Trash2 size={14} />
              Clear chat
            </button>
          </div>

          <div className="bh-chat-messages">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                className={`bh-message ${message.role}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bh-message-icon">
                  {message.role === "assistant" ? (
                    <Bot size={17} />
                  ) : (
                    <User size={17} />
                  )}
                </div>

                <div className="bh-message-bubble">
                  {message.content}
                </div>
              </motion.div>
            ))}

            {loading && (
              <div className="bh-message assistant">
                <div className="bh-message-icon">
                  <Bot size={17} />
                </div>
                <div className="bh-message-bubble">
                  <div className="bh-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span style={{ color: "#a99cbe", fontSize: 11 }}>
                    BreakTheHook is thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {messages.length <= 1 && (
            <div className="bh-chat-suggestions">
              <h4>
                <Sparkles
                  size={12}
                  style={{ display: "inline", marginRight: 6 }}
                />
                Suggested questions
              </h4>

              <div className="bh-suggestion-grid">
                {suggestions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      className="bh-suggestion"
                      disabled={loading}
                      onClick={() => sendMessage(item.question)}
                    >
                      <Icon size={19} />
                      <div>
                        <strong>{item.title}</strong>
                        <span>Ask BreakTheHook AI</span>
                      </div>
                      <ArrowRight size={14} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="bh-chat-input-area">
            {error && <p className="bh-chat-error">{error}</p>}

            <div className="bh-chat-input-box">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about cyber safety..."
                rows={1}
                maxLength={5000}
                disabled={loading}
              />

              <button
                className="bh-chat-send"
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                title="Send message"
              >
                {loading ? (
                  <LoaderCircle size={18} className="spin" />
                ) : (
                  <Send size={17} />
                )}
              </button>
            </div>

            <p className="bh-chat-note">
              BreakTheHook AI can make mistakes. Never share OTPs, passwords,
              PINs or sensitive banking information.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
