
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, FileText, ShieldCheck, Sparkles, Copy, Download,
  Loader2, CheckCircle2, AlertTriangle, RotateCcw,
} from "lucide-react";

const API_URL = "http://https://breakthehook.onrender.com";

export default function IncidentReport({ onBack }) {
  const initialForm = {
    incident_type: "UPI Fraud",
    incident_date: "",
    incident_time: "",
    description: "",
    financial_loss: "",
    evidence: "",
    actions_taken: "",
  };

  const [form, setForm] = useState(initialForm);
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const updateField = (e) => {
    const { name, value } = e.target;

    if (name === "financial_loss") {
      const numericValue = value
        .replace(/[^\d.]/g, "")
        .replace(/(\..*)\./g, "$1");

      setForm((prev) => ({ ...prev, [name]: numericValue }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const generateReport = async (e) => {
    e.preventDefault();

    if (!form.description.trim()) {
      setError("Please describe what happened.");
      return;
    }

    setLoading(true);
    setError("");
    setReport("");

    try {
      const response = await fetch(`${API_URL}/api/generate-report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate the report.");
      }

      setReport(data.report);
    } catch (err) {
      setError(
        err.message ||
        "Could not connect to the backend. Check whether Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Could not copy the report. Please copy it manually.");
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setReport("");
    setError("");
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 15px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#171329",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    marginTop: "8px",
  };

  const labelStyle = {
    color: "#c9c3dc",
    fontSize: "13px",
    fontWeight: 600,
  };

  const fieldStyle = { marginBottom: "20px" };

  return (
    <div className="incident-page">
      <style>{`
        .incident-page {
          min-height: 100vh;
          background: #0d0b18;
          color: #fff;
          padding: 35px 6%;
          font-family: inherit;
        }
        .incident-container { max-width: 1050px; margin: 0 auto; }
        .incident-header {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 32px;
        }
        .incident-back {
          background: #211b35; border: 1px solid #39304f;
          color: white; border-radius: 10px;
          padding: 10px 13px; cursor: pointer;
        }
        .incident-layout {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 24px; align-items: start;
        }
        .incident-panel {
          background: #151225;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 18px; padding: 25px;
        }
        .incident-primary {
          width: 100%; padding: 14px; border: none;
          border-radius: 10px;
          background: linear-gradient(100deg, #8b5cf6, #6d4aff);
          color: white; font-weight: 700; font-size: 14px;
          cursor: pointer; display: flex; align-items: center;
          justify-content: center; gap: 9px;
        }
        .incident-primary:disabled { opacity: 0.6; cursor: not-allowed; }
        .incident-secondary {
          border: 1px solid #403650; background: #211b35;
          color: white; padding: 11px 15px; border-radius: 9px;
          cursor: pointer; display: inline-flex;
          align-items: center; gap: 8px; font-size: 13px;
        }
        .incident-report-text {
          white-space: pre-wrap; overflow-wrap: anywhere;
          line-height: 1.8; color: #e5e0f2; font-size: 13px;
        }
        .incident-page input:focus,
        .incident-page textarea:focus,
        .incident-page select:focus {
          border-color: #9b78ff !important;
        }
        @media(max-width: 760px) {
          .incident-layout { grid-template-columns: 1fr; }
          .incident-page { padding: 24px 5%; }
        }
        @media print {
          @page { size: A4; margin: 18mm; }
          body { background: white !important; }
          .incident-page * { visibility: hidden !important; }
          .incident-report-text,
          .incident-report-text * { visibility: visible !important; }
          .incident-report-text {
            position: absolute; left: 0; top: 0; width: 100%;
            color: black !important; background: white !important;
            font-size: 11pt; line-height: 1.7;
          }
        }
      `}</style>

      <div className="incident-container">
        <div className="incident-header">
          {onBack && (
            <button className="incident-back" onClick={onBack}>
              <ArrowLeft size={18} />
            </button>
          )}
          <div>
            <div style={{ color: "#a78bfa", fontSize: "12px", fontWeight: 700 }}>
              BREAKTHEHOOK / SAFETY TOOLS
            </div>
            <h1 style={{ fontSize: "27px", margin: "6px 0 0" }}>
              Incident Report Generator
            </h1>
          </div>
        </div>

        <div style={{
          background: "rgba(139,92,246,0.10)",
          border: "1px solid rgba(139,92,246,0.25)",
          borderRadius: "12px", padding: "15px 18px",
          marginBottom: "25px", display: "flex",
          gap: "12px", alignItems: "flex-start",
        }}>
          <ShieldCheck color="#a78bfa" size={22} />
          <div>
            <strong style={{ fontSize: "14px" }}>Document what happened.</strong>
            <p style={{ color: "#aaa2c2", fontSize: "12px", margin: "5px 0 0" }}>
              Enter the details of a suspected cyber incident. AI will organize
              the information into a structured report that you can review and save.
            </p>
          </div>
        </div>

        <div className="incident-layout">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="incident-panel incident-form-panel"
          >
            <h2 style={{ fontSize: "18px", marginTop: 0 }}>
              <FileText size={19} color="#a78bfa"
                style={{ verticalAlign: "middle", marginRight: "9px" }} />
              Incident Details
            </h2>

            <form onSubmit={generateReport}>
              <div style={fieldStyle}>
                <label style={labelStyle}>Incident Type *</label>
                <select name="incident_type" value={form.incident_type}
                  onChange={updateField} style={inputStyle} required>
                  <option>UPI Fraud</option>
                  <option>Digital Arrest Scam</option>
                  <option>Phishing</option>
                  <option>Voice Cloning / Impersonation</option>
                  <option>Online Shopping Fraud</option>
                  <option>Investment Scam</option>
                  <option>Identity Theft</option>
                  <option>Social Media Scam</option>
                  <option>Other Cybercrime</option>
                </select>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
              }}>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Incident Date</label>
                  <input type="date" name="incident_date"
                    value={form.incident_date} onChange={updateField}
                    style={inputStyle} />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Approx. Time</label>
                  <input type="time" name="incident_time"
                    value={form.incident_time} onChange={updateField}
                    style={inputStyle} />
                </div>
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>What happened? *</label>
                <textarea name="description" value={form.description}
                  onChange={updateField}
                  placeholder="Describe the call, message, website, or incident."
                  rows={5} required
                  style={{ ...inputStyle, resize: "vertical" }} />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>Estimated Financial Loss (numbers only)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  name="financial_loss"
                  value={form.financial_loss}
                  onChange={updateField}
                  placeholder="Example: 5000"
                  style={inputStyle}
                />
                <small style={{ color: "#827b99" }}>
                  Enter the amount in rupees without ₹ or commas.
                </small>
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>Available Evidence</label>
                <textarea name="evidence" value={form.evidence}
                  onChange={updateField}
                  placeholder="Example: Transaction screenshot, suspicious phone number, email, or WhatsApp messages."
                  rows={3} style={{ ...inputStyle, resize: "vertical" }} />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>Actions Already Taken</label>
                <textarea name="actions_taken" value={form.actions_taken}
                  onChange={updateField}
                  placeholder="Example: Contacted bank, blocked number, reported account."
                  rows={3} style={{ ...inputStyle, resize: "vertical" }} />
              </div>

              <div style={{
                padding: "12px", background: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.2)",
                borderRadius: "9px", marginBottom: "18px",
                display: "flex", gap: "9px",
              }}>
                <AlertTriangle size={17} color="#fbbf24"
                  style={{ flexShrink: 0 }} />
                <p style={{ margin: 0, fontSize: "11px", color: "#c8bda5" }}>
                  Never enter OTPs, passwords, UPI PINs, CVVs, or full bank
                  or identity numbers.
                </p>
              </div>

              {error && <p style={{ color: "#fca5a5", fontSize: "12px" }}>{error}</p>}

              <button type="submit" className="incident-primary" disabled={loading}>
                {loading ? (
                  <><Loader2 size={17} /> Generating Report...</>
                ) : (
                  <><Sparkles size={17} /> Generate Incident Report</>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="incident-panel"
          >
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between", gap: "10px",
              marginBottom: "20px",
            }}>
              <h2 style={{ fontSize: "18px", margin: 0 }}>
                <Sparkles size={18} color="#a78bfa"
                  style={{ verticalAlign: "middle", marginRight: "8px" }} />
                Generated Report
              </h2>
              {report && (
                <span style={{
                  color: "#86efac", fontSize: "11px",
                  display: "flex", alignItems: "center", gap: "5px",
                }}>
                  <CheckCircle2 size={14} /> Ready
                </span>
              )}
            </div>

            {report ? (
              <>
                <div className="incident-report-text">{report}</div>
                <div className="incident-actions" style={{
                  display: "flex", gap: "10px", flexWrap: "wrap",
                  marginTop: "25px",
                }}>
                  <button className="incident-secondary" onClick={copyReport}>
                    {copied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                    {copied ? "Copied!" : "Copy Report"}
                  </button>
                  <button className="incident-secondary" onClick={() => window.print()}>
                    <Download size={15} /> Save as PDF
                  </button>
                  <button className="incident-secondary" onClick={resetForm}>
                    <RotateCcw size={15} /> New Report
                  </button>
                </div>
              </>
            ) : (
              <div style={{
                minHeight: "380px", display: "flex",
                flexDirection: "column", alignItems: "center",
                justifyContent: "center", textAlign: "center",
                color: "#827b99",
              }}>
                <div style={{
                  width: "65px", height: "65px", borderRadius: "18px",
                  background: "#211b35", display: "grid",
                  placeItems: "center", marginBottom: "18px",
                }}>
                  <FileText size={30} color="#a78bfa" />
                </div>
                <strong style={{ color: "#d8d1e8", fontSize: "15px" }}>
                  Your report will appear here
                </strong>
                <p style={{ maxWidth: "260px", fontSize: "12px", lineHeight: 1.7 }}>
                  Fill in the incident details and click Generate Incident
                  Report to create your document.
                </p>
              </div>
            )}
          </motion.div>
        </div>

        <p className="incident-disclaimer" style={{
          textAlign: "center", color: "#77708b",
          fontSize: "11px", marginTop: "25px",
        }}>
          BreakTheHook creates a draft for review. It does not file or submit an
          official police or cybercrime complaint.
        </p>
      </div>
    </div>
  );
}
