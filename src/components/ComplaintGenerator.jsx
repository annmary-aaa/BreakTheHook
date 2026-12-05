
import { useState } from "react";
import { ArrowLeft, FileText, Copy, Printer, ShieldCheck } from "lucide-react";

export default function ComplaintGenerator({ onBack }) {
  const initialForm = {
    name: "",
    contact: "",
    incidentType: "UPI Fraud",
    date: "",
    amount: "",
    description: "",
    evidence: "",
    actions: "",
  };

  const [form, setForm] = useState(initialForm);
  const [complaint, setComplaint] = useState("");
  const [copied, setCopied] = useState(false);

  const [errors, setErrors] = useState({});

  const update = (e) => {
    const { name, value } = e.target;
    let cleanValue = value;

    if (name === "contact") {
      cleanValue = value.replace(/\D/g, "").slice(0, 10);
    }

    if (name === "name") {
      cleanValue = value.replace(/[^\p{L}\s]/gu, "");
    }

    if (name === "amount") {
      cleanValue = value
        .replace(/[^\d.]/g, "")
        .replace(/(\..*)\./g, "$1");
    }

    setForm((prev) => ({ ...prev, [name]: cleanValue }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const generateComplaint = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^\d{10}$/.test(form.contact)) {
      newErrors.contact = "Enter a valid 10-digit mobile number.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Please describe what happened.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const text = `TO
The Station House Officer / Cyber Crime Police Station

SUBJECT: Complaint regarding ${form.incidentType}

Respected Sir/Madam,

I, ${form.name}, wish to report a cybercrime incident and request your assistance in investigating the matter.

CONTACT DETAILS
Name: ${form.name}
Contact: ${form.contact}

INCIDENT DETAILS
Type of incident: ${form.incidentType}
Date of incident: ${form.date || "Not specified"}
Amount involved: ${form.amount ? "₹" + form.amount : "Not specified"}

DESCRIPTION OF THE INCIDENT
${form.description}

AVAILABLE EVIDENCE
${form.evidence || "Evidence details not provided."}

ACTION ALREADY TAKEN
${form.actions || "No action specified."}

REQUEST
I request the concerned authorities to kindly examine this complaint, investigate the incident, take appropriate action, and guide me regarding any further documentation required.

I confirm that the information provided above is based on the details currently available to me.

Thank you.

Yours faithfully,
${form.name}
Contact: ${form.contact}

---
Generated with BreakTheHook.
This is a draft for review, not an officially submitted complaint.`;

    setComplaint(text);
    setCopied(false);
  };

  const copyComplaint = async () => {
    try {
      await navigator.clipboard.writeText(complaint);
      setCopied(true);
    } catch {
      alert("Unable to copy. Please select and copy the complaint manually.");
    }
  };

  return (
    <div className="complaint-page">
      <style>{`
        .complaint-page {
          min-height: 100vh; padding: 35px 20px 60px;
          background: #090812; color: #f5f1ff;
          font-family: Inter, Arial, sans-serif;
        }
        .complaint-container { max-width: 850px; margin: auto; }
        .complaint-back {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 14px; border-radius: 9px;
          border: 1px solid #39304e; background: #171326;
          color: white; cursor: pointer; margin-bottom: 35px;
        }
        .complaint-heading { margin-bottom: 28px; }
        .complaint-heading h1 { font-size: 34px; margin: 12px 0; }
        .complaint-heading p { color: #aaa3bb; line-height: 1.7; }
        .complaint-kicker {
          color: #b69aff; font-size: 11px;
          letter-spacing: 2px; font-weight: bold;
        }
        .complaint-card {
          padding: 28px; border-radius: 18px;
          border: 1px solid #302744; background: #12101e;
          margin-bottom: 22px;
        }
        .complaint-card h2 {
          font-size: 18px; margin: 0 0 22px;
          display: flex; align-items: center; gap: 9px;
        }
        .complaint-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 17px;
        }
        .complaint-field {
          display: flex; flex-direction: column; gap: 8px;
        }
        .complaint-field.full { grid-column: 1 / -1; }
        .complaint-field label { font-size: 12px; color: #c7bfd9; }
        .complaint-field input,
        .complaint-field textarea,
        .complaint-field select {
          width: 100%; padding: 13px; border-radius: 9px;
          background: #0b0a13; border: 1px solid #393149;
          color: white; outline: none; font: inherit; font-size: 13px;
          box-sizing: border-box;
        }
        .complaint-field textarea { min-height: 105px; resize: vertical; }
        .complaint-field input:focus,
        .complaint-field textarea:focus,
        .complaint-field select:focus { border-color: #9870ef; }
        .complaint-error { color: #fca5a5; font-size: 11px; }
        .complaint-generate, .complaint-action {
          border: 0; border-radius: 9px; padding: 13px 17px;
          display: inline-flex; align-items: center;
          justify-content: center; gap: 9px;
          font-weight: bold; cursor: pointer;
        }
        .complaint-generate {
          color: white; background: linear-gradient(135deg,#9567ff,#6338c9);
        }
        .complaint-action {
          color: #e3d8ff; background: #211a34;
          border: 1px solid #49396b;
        }
        .complaint-output {
          white-space: pre-wrap; overflow-wrap: anywhere;
          color: #ddd6ed; background: #0b0a13;
          border: 1px solid #393149; border-radius: 10px;
          padding: 22px; font-size: 13px; line-height: 1.8;
        }
        .complaint-note {
          color: #a79bbd; font-size: 12px;
          line-height: 1.7; margin-top: 17px;
        }
        @media(max-width:600px) {
          .complaint-grid { grid-template-columns: 1fr; }
          .complaint-field.full { grid-column: auto; }
          .complaint-card { padding: 19px; }
          .complaint-heading h1 { font-size: 27px; }
        }
        @media print {
          @page { size: A4; margin: 18mm; }
          body { background: white !important; color: black !important; }
          .complaint-page * { visibility: hidden !important; }
          .complaint-output,
          .complaint-output * { visibility: visible !important; }
          .complaint-output {
            position: absolute; left: 0; top: 0; width: 100%;
            color: #111 !important; background: white !important;
            border: none !important; padding: 0 !important;
            font-size: 11pt; line-height: 1.7;
            white-space: pre-wrap;
          }
        }
      `}</style>

      <div className="complaint-container">
        <button className="complaint-back" onClick={onBack}>
          <ArrowLeft size={17} /> Back
        </button>

        <div className="complaint-heading">
          <div className="complaint-kicker">BREAKTHEHOOK • REPORTING TOOL</div>
          <h1>Cybercrime Complaint Generator</h1>
          <p>
            Enter the incident details to prepare a structured complaint
            draft that you can review, copy and print.
          </p>
        </div>

        <form className="complaint-card" onSubmit={generateComplaint}>
          <h2><FileText size={19} /> Incident information</h2>

          <div className="complaint-grid">
            <div className="complaint-field">
              <label>Your name *</label>
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
                required
              />
              {errors.name && <span className="complaint-error">{errors.name}</span>}
            </div>

            <div className="complaint-field">
              <label>Contact number *</label>
              <input
                type="tel"
                inputMode="numeric"
                name="contact"
                value={form.contact}
                onChange={update}
                placeholder="10-digit mobile number"
                maxLength={10}
                required
              />
              {errors.contact && <span className="complaint-error">{errors.contact}</span>}
            </div>

            <div className="complaint-field">
              <label>Incident type *</label>
              <select name="incidentType" value={form.incidentType} onChange={update}>
                <option>UPI Fraud</option>
                <option>Digital Arrest Scam</option>
                <option>Voice Cloning Scam</option>
                <option>Phishing</option>
                <option>Identity Theft</option>
                <option>OTP Fraud</option>
                <option>Other Cybercrime</option>
              </select>
            </div>

            <div className="complaint-field">
              <label>Date of incident</label>
              <input type="date" name="date" value={form.date} onChange={update} />
            </div>

            <div className="complaint-field">
              <label>Amount involved (if any)</label>
              <input
                type="text"
                inputMode="decimal"
                name="amount"
                value={form.amount}
                onChange={update}
                placeholder="e.g. 5000"
              />
              <small style={{ color: "#a79bbd" }}>
                Numbers only. Enter the amount in rupees without symbols or commas.
              </small>
            </div>

            <div className="complaint-field full">
              <label>Describe what happened *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={update}
                required
                placeholder="Explain how the incident happened, how you were contacted and what the scammer asked you to do..."
              />
              {errors.description && (
                <span className="complaint-error">{errors.description}</span>
              )}
            </div>

            <div className="complaint-field full">
              <label>Available evidence</label>
              <textarea
                name="evidence"
                value={form.evidence}
                onChange={update}
                placeholder="Mention screenshots, transaction IDs, phone numbers, emails or messages you have..."
              />
            </div>

            <div className="complaint-field full">
              <label>Actions already taken</label>
              <textarea
                name="actions"
                value={form.actions}
                onChange={update}
                placeholder="e.g. Contacted bank, blocked number, called 1930..."
              />
            </div>
          </div>

          <button className="complaint-generate" type="submit" style={{ marginTop: 23 }}>
            <FileText size={17} /> Generate Complaint
          </button>
        </form>

        {complaint && (
          <div className="complaint-card">
            <h2><ShieldCheck size={19} /> Your complaint draft</h2>

            <div className="complaint-output">{complaint}</div>

            <div className="complaint-actions" style={{
              display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18,
            }}>
              <button className="complaint-action" onClick={copyComplaint}>
                <Copy size={16} /> {copied ? "Copied!" : "Copy Complaint"}
              </button>
              <button className="complaint-action" onClick={() => window.print()}>
                <Printer size={16} /> Print / Save PDF
              </button>
            </div>
          </div>
        )}

        <p className="complaint-note">
          <strong>Safety:</strong> Do not enter OTPs, passwords, UPI PINs,
          CVVs or complete bank account or identity numbers. Review the
          generated draft before submitting it. This tool does not submit
          complaints to authorities.
          <br /><br />
          In India, call 1930 promptly for financial cyber fraud or report
          at cybercrime.gov.in.
        </p>
      </div>
    </div>
  );
}
