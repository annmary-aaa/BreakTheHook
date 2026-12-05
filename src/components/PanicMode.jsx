
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldAlert,
  AlertTriangle,
  PhoneOff,
  Copy,
  Volume2,
  Check,
  MessageCircle,
  Sparkles,
  LoaderCircle,
  ScanSearch,
  LockKeyhole
} from "lucide-react";

const API_URL = "http://https://breakthehook.onrender.com";

const scenarios = [
  {
    title: "Digital Arrest Threat",
    description: "Someone claims to be police or an investigation officer.",
    icon: ShieldAlert,
    sample:
      "A police officer says I am under digital arrest. I must stay on a video call and transfer money immediately."
  },
  {
    title: "Family Emergency",
    description: "Someone claims a family member is in danger.",
    icon: PhoneOff,
    sample:
      "Someone called saying my son has been arrested and I must immediately send money to secure his release. They told me not to contact anyone."
  },
  {
    title: "Secrecy & Video Call",
    description: "Someone pressures you to stay on a call and tell nobody.",
    icon: LockKeyhole,
    sample:
      "The caller says I must stay on this video call, cannot disconnect, and must not tell my family about the investigation."
  },
  {
    title: "OTP / UPI / Screen Sharing",
    description: "Someone requests banking information or device access.",
    icon: AlertTriangle,
    sample:
      "A bank representative says my account will be blocked unless I share my OTP and install a screen-sharing application."
  }
];

export default function PanicMode({ onClose }) {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleScenario = (scenario) => {
    setSelectedScenario(scenario);
    setMessage(scenario.sample);
    setResult(null);
    setError("");
  };

  const analyseMessage = async () => {
    if (!message.trim()) {
      setError("Enter a suspicious message or select a scenario first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed. Please try again.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to BreakTheHook's backend. Check that Flask is running on port 5000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = async () => {
    if (!result?.safe_response) return;

    try {
      await navigator.clipboard.writeText(result.safe_response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy the response. Please copy it manually.");
    }
  };

  const readResponse = () => {
    if (!result?.safe_response || !("speechSynthesis" in window)) {
      setError("Read-aloud is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(result.safe_response);
    speech.rate = 0.9;
    window.speechSynthesis.speak(speech);
  };

  const riskColor = {
    High: "#ff5b6e",
    Medium: "#ffb84d",
    Low: "#42d6a4",
    Unclear: "#a9a2c7"
  };

  const whatsappMessage = encodeURIComponent(
    "I received a suspicious call/message and need your help. Please contact me directly. I am independently verifying the situation."
  );

  return (
    <AnimatePresence>
      <motion.div
        className="panic-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="panic-panel"
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="panic-close" onClick={onClose}>
            <X size={20} />
          </button>

          <div className="panic-topline">
            <ShieldAlert size={17} />
            <span>BREAKTHEHOOK · PANIC MODE</span>
          </div>

          <div className="panic-heading-row">
            <div>
              <h2>Take a breath. You're in control.</h2>
              <p>
                Don't panic. Let's examine the warning signs before you take
                any action.
              </p>
            </div>
          </div>

          <div className="panic-warning">
            <AlertTriangle size={20} />
            <div>
              <strong>Are you being pressured right now?</strong>
              <p>
                Never share an OTP, PIN, password or banking information.
                You can disconnect and verify independently.
              </p>
            </div>
          </div>

          <section style={{ marginTop: 25 }}>
            <h3 style={{ marginBottom: 8 }}>01 — What is happening?</h3>
            <p style={{ color: "#aaa4bd", fontSize: 13, marginBottom: 15 }}>
              Select a situation to load an example, or describe what happened
              below.
            </p>

            <div className="scenario-grid">
              {scenarios.map((scenario) => {
                const Icon = scenario.icon;
                const active = selectedScenario?.title === scenario.title;

                return (
                  <button
                    key={scenario.title}
                    className={`scenario-card ${active ? "active" : ""}`}
                    onClick={() => handleScenario(scenario)}
                    style={{
                      borderColor: active ? "#a78bfa" : undefined,
                      background: active
                        ? "rgba(139,92,246,0.15)"
                        : undefined
                    }}
                  >
                    <Icon size={21} />
                    <strong>{scenario.title}</strong>
                    <span>{scenario.description}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section style={{ marginTop: 25 }}>
            <h3 style={{ marginBottom: 8 }}>02 — Describe the message or call</h3>
            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setResult(null);
                setError("");
              }}
              placeholder="Paste a suspicious SMS, WhatsApp message, email or call transcript here..."
              maxLength={10000}
              rows={5}
              style={{
                width: "100%",
                boxSizing: "border-box",
                resize: "vertical",
                padding: 16,
                borderRadius: 13,
                border: "1px solid rgba(167,139,250,0.3)",
                background: "rgba(255,255,255,0.04)",
                color: "#fff",
                fontSize: 14,
                lineHeight: 1.6,
                outline: "none",
                fontFamily: "inherit"
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#88819f",
                fontSize: 11,
                marginTop: 7
              }}
            >
              <span>Remove personal details before pasting.</span>
              <span>{message.length}/10000</span>
            </div>

            <button
              className="analyse-button"
              onClick={analyseMessage}
              disabled={loading || !message.trim()}
              style={{
                width: "100%",
                marginTop: 15,
                opacity: loading || !message.trim() ? 0.65 : 1,
                cursor: loading ? "wait" : "pointer"
              }}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="spin"
                  />
                  Analysing with Gemini...
                </>
              ) : (
                <>
                  <ScanSearch size={18} />
                  Analyse with BreakTheHook
                  <Sparkles size={16} />
                </>
              )}
            </button>

            {error && (
              <p
                style={{
                  color: "#ff7180",
                  fontSize: 13,
                  marginTop: 12
                }}
              >
                {error}
              </p>
            )}
          </section>

          {result && (
            <motion.section
              className="safety-result"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginTop: 28 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap"
                }}
              >
                <h3>03 — Your Hook Radar Analysis</h3>
                <span
                  style={{
                    background: `${riskColor[result.risk_level] || "#a9a2c7"}20`,
                    color: riskColor[result.risk_level] || "#a9a2c7",
                    padding: "7px 12px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700
                  }}
                >
                  {result.risk_level} RISK
                </span>
              </div>

              <p style={{ color: "#c5bfd7", fontSize: 14, lineHeight: 1.7 }}>
                {result.summary}
              </p>

              <div
                style={{
                  fontSize: 11,
                  color: "#9b91b7",
                  marginTop: 8
                }}
              >
                Analysis source:{" "}
                {result.analysis_source === "gemini"
                  ? "Gemini AI"
                  : "Local rule-based analysis"}
              </div>

              <h4 style={{ marginTop: 22, marginBottom: 12 }}>
                Warning signals detected
              </h4>

              {result.signals?.length > 0 ? (
                <div style={{ display: "grid", gap: 10 }}>
                  {result.signals.map((signal, index) => (
                    <div
                      key={`${signal.name}-${index}`}
                      style={{
                        padding: 13,
                        borderRadius: 11,
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)"
                      }}
                    >
                      <strong style={{ fontSize: 13 }}>
                        <AlertTriangle
                          size={14}
                          style={{
                            display: "inline",
                            marginRight: 8,
                            color: "#ffb84d"
                          }}
                        />
                        {signal.name}
                      </strong>
                      <p
                        style={{
                          color: "#aaa4bd",
                          fontSize: 12,
                          lineHeight: 1.6,
                          marginTop: 6
                        }}
                      >
                        {signal.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "#aaa4bd", fontSize: 13 }}>
                  No clear warning signals were identified. This does not
                  establish that the message is genuine.
                </p>
              )}

              <div className="exit-script" style={{ marginTop: 22 }}>
                <h4>04 — Your safe exit response</h4>
                <p>{result.safe_response}</p>

                <div
                  className="script-actions"
                  style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
                >
                  <button onClick={copyResponse}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Copied!" : "Copy response"}
                  </button>
                  <button onClick={readResponse}>
                    <Volume2 size={15} />
                    Read aloud
                  </button>
                </div>
              </div>

              <h4 style={{ marginTop: 22, marginBottom: 12 }}>
                05 — What should you do next?
              </h4>

              <ol
                style={{
                  paddingLeft: 22,
                  color: "#c5bfd7",
                  fontSize: 13,
                  lineHeight: 1.9
                }}
              >
                {result.next_steps?.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              <p
                style={{
                  color: "#938ba9",
                  fontSize: 11,
                  lineHeight: 1.6,
                  marginTop: 15
                }}
              >
                {result.disclaimer}
              </p>
            </motion.section>
          )}

          <section className="panic-help" style={{ marginTop: 25 }}>
            <h3>Need someone you trust?</h3>
            <p>
              Don't handle a threatening situation alone. Contact a trusted
              family member or friend through a separate channel.
            </p>

            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="trusted-contact-button"
              style={{ textDecoration: "none" }}
            >
              <MessageCircle size={17} />
              Contact trusted person on WhatsApp
            </a>
          </section>

          <div
            style={{
              marginTop: 20,
              padding: 15,
              borderRadius: 12,
              background: "rgba(167,139,250,0.08)",
              fontSize: 12,
              color: "#c5bfd7",
              lineHeight: 1.8
            }}
          >
            <strong style={{ color: "#fff" }}>
              Indian cybercrime support
            </strong>
            <br />
            Cyber fraud helpline: <strong>1930</strong>
            <br />
            Report online:{" "}
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#b99cff" }}
            >
              cybercrime.gov.in
            </a>
          </div>

          <div className="panic-footer">
            BreakTheHook is a safety assistant, not a law enforcement or
            identity verification service. Its analysis can be wrong.
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
