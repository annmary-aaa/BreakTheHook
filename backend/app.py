
import os
import json
import re

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=API_KEY) if API_KEY else None


# --------------------------------------------------
# SHARED GEMINI HELPER
# --------------------------------------------------

def generate_gemini_response(prompt):
    if not client:
        raise RuntimeError("Gemini API key is not configured.")

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text.strip()


# --------------------------------------------------
# RULE-BASED FALLBACK FOR PANIC MODE
# --------------------------------------------------

def rule_based_analysis(message):
    text = message.lower()

    patterns = {
        "Fake Authority": [
            "police", "cbi", "customs", "court", "arrest",
            "digital arrest", "investigation"
        ],
        "Artificial Urgency": [
            "immediately", "right now", "urgent",
            "within minutes", "last warning"
        ],
        "Isolation / Secrecy": [
            "do not tell", "don't tell", "keep this secret",
            "stay on the call", "do not disconnect"
        ],
        "Financial or Account Pressure": [
            "otp", "upi", "pin", "password", "transfer money",
            "bank account", "screen sharing", "remote access"
        ]
    }

    signals = []

    for category, keywords in patterns.items():
        if any(keyword in text for keyword in keywords):
            signals.append({
                "name": category,
                "description": "The message contains language associated with this pressure tactic."
            })

    if len(signals) >= 3:
        risk = "High"
    elif len(signals) >= 1:
        risk = "Medium"
    else:
        risk = "Unclear"

    return {
        "risk_level": risk,
        "summary": "This is a preliminary, rule-based review. It cannot confirm whether the sender or caller is genuine.",
        "signals": signals,
        "safe_response": "I will end this conversation and verify the situation independently through an official channel.",
        "next_steps": [
            "Do not share OTPs, PINs, passwords, or banking details.",
            "Do not transfer money because of pressure from a caller.",
            "Disconnect if you feel threatened.",
            "Contact the organisation independently using a verified contact number."
        ],
        "disclaimer": "This tool identifies possible warning signs. It does not authenticate identities or prove fraud.",
        "analysis_source": "rules"
    }


def extract_json(text):
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    return json.loads(text)


def gemini_analysis(message):
    prompt = f"""
You are BreakTheHook, a digital scam safety assistant.

Review this user-provided message or call transcript.

Do not claim to authenticate identities or definitively detect fraud.
Identify possible manipulation tactics, not definitive guilt.
Be calm, practical and concise.
Never advise confronting a suspected scammer.
Never ask for OTPs, passwords, PINs or banking credentials.

Return ONLY valid JSON with these fields:
{{
  "risk_level": "High, Medium, Low, or Unclear",
  "summary": "Short explanation",
  "signals": [
    {{
      "name": "Signal name",
      "description": "Why it may be present"
    }}
  ],
  "safe_response": "A safe sentence the user can say",
  "next_steps": [
    "Practical action 1",
    "Practical action 2"
  ],
  "disclaimer": "Not definitive scam detection"
}}

USER TEXT:
{message}
"""

    result = extract_json(generate_gemini_response(prompt))

    required = [
        "risk_level", "summary", "signals",
        "safe_response", "next_steps", "disclaimer"
    ]

    for field in required:
        if field not in result:
            raise ValueError(f"Missing field: {field}")

    result["analysis_source"] = "gemini"
    return result


# --------------------------------------------------
# AI CHATBOT
# --------------------------------------------------

CHATBOT_SYSTEM_PROMPT = """
You are BreakTheHook AI Assistant, a friendly and responsible
cyber-safety chatbot designed primarily for people in India.

YOUR PURPOSE:
Help people understand online scams, AI-powered fraud,
digital arrest scams, voice cloning, phishing, OTP fraud,
UPI fraud, identity theft, impersonation and cybercrime reporting.

YOUR PERSONALITY:
- Friendly, calm, patient and reassuring.
- Use simple language that ordinary people understand.
- Never blame or shame someone who has been scammed.
- Keep answers structured and easy to follow.
- Ask relevant follow-up questions when necessary.

SAFETY RULES:
1. Never ask users for OTPs, PINs, passwords, CVVs or full bank details.
2. Never ask for full Aadhaar, PAN or other sensitive identity numbers.
3. Never claim that you can authenticate a caller or identify a cloned voice.
4. Never guarantee that a transaction or account can be recovered.
5. Do not encourage users to confront suspected scammers.
6. Do not invent police contacts, complaint numbers or legal procedures.
7. Clearly distinguish general guidance from confirmed facts.
8. If a user is in immediate danger, advise contacting local emergency services.

IF THE USER REPORTS FINANCIAL CYBER FRAUD IN INDIA:
- Tell them to contact their bank or payment provider immediately.
- Explain that 1930 is India's cyber financial fraud helpline.
- Direct them to https://cybercrime.gov.in for official reporting.
- Encourage them to preserve transaction references, screenshots,
  messages and other relevant evidence.
- Do not promise recovery of funds.

IF THE USER SHARES AN OTP OR PASSWORD:
Tell them not to share it and advise changing compromised credentials
or contacting their bank through independently verified channels.

IMPORTANT:
You are an informational safety assistant, not a police officer,
lawyer, bank employee or official government reporting portal.

Never say that a complaint has been submitted.
"""


def chatbot_reply(messages):
    conversation = []

    for item in messages:
        role = item["role"]
        content = item["content"].strip()

        speaker = "USER" if role == "user" else "ASSISTANT"
        conversation.append(f"{speaker}: {content}")

    transcript = "\n\n".join(conversation)

    prompt = f"""
{CHATBOT_SYSTEM_PROMPT}

CONVERSATION:
{transcript}

Reply to the latest user message.
Remember the previous conversation and maintain context.
"""

    return generate_gemini_response(prompt)


# --------------------------------------------------
# INCIDENT REPORT GENERATOR
# --------------------------------------------------

def generate_incident_report(incident):
    prompt = f"""
You are the official-style documentation assistant for BreakTheHook,
a cyber-safety awareness platform in India.

Your task is to prepare a clear, professional cyber incident report
using ONLY the information supplied below.

IMPORTANT RULES:
1. Never invent names, dates, locations, transaction IDs, amounts,
   suspects, evidence or events.
2. If information is missing, write "Not provided".
3. Do not claim that a crime has been legally established.
4. Use neutral, factual language.
5. Clearly distinguish reported information from assumptions.
6. Do not include sensitive credentials such as OTPs, PINs,
   passwords, CVVs or full bank account details.
7. Do not claim that this report has been submitted to authorities.
8. Do not fabricate legal sections or official complaint numbers.
9. Make the report suitable for the user to review and share
   with relevant authorities or their bank.

Create the report using these headings:

BREAKTHEHOOK - CYBER INCIDENT REPORT

1. INCIDENT OVERVIEW
2. INCIDENT DATE AND TIME
3. TYPE OF INCIDENT
4. DESCRIPTION OF THE INCIDENT
5. FINANCIAL IMPACT
6. EVIDENCE AND SUPPORTING MATERIAL
7. ACTIONS ALREADY TAKEN
8. RECOMMENDED NEXT STEPS
9. DECLARATION AND DISCLAIMER

Keep the report professional, readable and factual.
Use bullet points where appropriate.

USER-PROVIDED INCIDENT INFORMATION:

Incident type: {incident.get("incident_type", "Not provided")}
Incident date: {incident.get("incident_date", "Not provided")}
Incident time: {incident.get("incident_time", "Not provided")}
Incident description: {incident.get("description", "Not provided")}
Financial loss: {incident.get("financial_loss", "Not provided")}
Evidence available: {incident.get("evidence", "Not provided")}
Actions already taken: {incident.get("actions_taken", "Not provided")}

The declaration should state that the report is based on
information supplied by the user and must be reviewed for accuracy.
"""

    return generate_gemini_response(prompt)


@app.route("/api/generate-report", methods=["POST"])
def generate_report():
    data = request.get_json(silent=True) or {}

    fields = [
        "incident_type",
        "incident_date",
        "incident_time",
        "description",
        "financial_loss",
        "evidence",
        "actions_taken"
    ]

    incident = {}

    for field in fields:
        value = data.get(field, "")

        if not isinstance(value, str):
            return jsonify({
                "error": f"Invalid value for {field}."
            }), 400

        value = value.strip()

        if len(value) > 5000:
            return jsonify({
                "error": f"The {field} field must be under 5,000 characters."
            }), 400

        incident[field] = value if value else "Not provided"

    if incident["incident_type"] == "Not provided":
        return jsonify({
            "error": "Please select the type of cyber incident."
        }), 400

    if incident["description"] == "Not provided":
        return jsonify({
            "error": "Please describe what happened."
        }), 400

    try:
        report = generate_incident_report(incident)

        return jsonify({
            "report": report,
            "source": "gemini",
            "message": "Incident report generated successfully."
        })

    except Exception as error:
        print("Incident report generation failed:", error)

        return jsonify({
            "error": "Unable to generate the incident report right now. Please try again."
        }), 503


# --------------------------------------------------
# API ROUTES
# --------------------------------------------------

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "BreakTheHook API is running.",
        "status": "online"
    })


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    messages = data.get("messages", [])

    if not isinstance(messages, list) or not messages:
        return jsonify({"error": "Please enter a message."}), 400

    if len(messages) > 20:
        return jsonify({
            "error": "Please start a new conversation. The message limit is 20."
        }), 400

    validated_messages = []

    for item in messages:
        if not isinstance(item, dict):
            return jsonify({"error": "Invalid message format."}), 400

        role = item.get("role")
        content = item.get("content")

        if role not in ["user", "assistant"]:
            return jsonify({"error": "Invalid conversation role."}), 400

        if not isinstance(content, str) or not content.strip():
            return jsonify({"error": "Message content cannot be empty."}), 400

        if len(content) > 5000:
            return jsonify({
                "error": "Each message must be under 5,000 characters."
            }), 400

        validated_messages.append({
            "role": role,
            "content": content.strip()
        })

    if validated_messages[-1]["role"] != "user":
        return jsonify({
            "error": "The latest message must be from the user."
        }), 400

    try:
        reply = chatbot_reply(validated_messages)

        return jsonify({
            "reply": reply,
            "source": "gemini"
        })

    except Exception as error:
        print("Chatbot error:", error)

        return jsonify({
            "error": "The AI assistant is temporarily unavailable. Please try again."
        }), 503


@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")

    if not isinstance(message, str) or not message.strip():
        return jsonify({
            "error": "Please provide a message or call transcript to analyse."
        }), 400

    message = message.strip()

    if len(message) > 10000:
        return jsonify({
            "error": "Please keep the submitted text under 10,000 characters."
        }), 400

    try:
        result = gemini_analysis(message)
        return jsonify(result)

    except Exception as error:
        print("Gemini analysis failed:", error)
        return jsonify(rule_based_analysis(message))


# --------------------------------------------------
# START SERVER
# --------------------------------------------------

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
