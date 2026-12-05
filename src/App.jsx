
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  ArrowUpRight,
  ArrowLeft,
  ScanEye,
  Fingerprint,
  Radio,
  LockKeyhole,
  Activity,
  Menu,
  X,
  Zap,
  FileText,
  MessageCircle,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import PanicMode from "./components/PanicMode";
import Chatbot from "./components/chatbot";
import IncidentReport from "./components/IncidentReport";
import ComplaintGenerator from "./components/ComplaintGenerator";
import Login from "./components/Login";
import "./App.css";

const threats = [
  {
    number: "01",
    title: "Digital Arrest",
    description:
      "Scammers impersonate police officers or government authorities to intimidate victims with fabricated legal threats.",
    icon: Fingerprint,
    tag: "FAKE AUTHORITY",
  },
  {
    number: "02",
    title: "AI Voice Cloning",
    description:
      "Fraudsters imitate the voice of someone you know to manufacture emergencies and demand urgent money transfers.",
    icon: Radio,
    tag: "IDENTITY DECEPTION",
  },
  {
    number: "03",
    title: "Psychological Manipulation",
    description:
      "Scammers use fear, urgency and isolation to stop victims from thinking clearly or seeking help.",
    icon: ScanEye,
    tag: "EMOTIONAL PRESSURE",
  },
  {
    number: "04",
    title: "Financial Traps",
    description:
      "Fraudsters pressure victims into sharing OTPs, UPI PINs, banking information or screen access.",
    icon: LockKeyhole,
    tag: "FINANCIAL EXPLOITATION",
  },
];

const radarSignals = [
  {
    title: "Fake Authority",
    description:
      "Someone claims to represent the police, CBI, RBI or another authority.",
  },
  {
    title: "Artificial Urgency",
    description:
      "You are pressured to act immediately without time to verify.",
  },
  {
    title: "Isolation Tactics",
    description:
      "You are told not to contact friends, family or anyone else.",
  },
  {
    title: "Irreversible Actions",
    description:
      "You are asked to transfer money, reveal OTPs or share screen access.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [panicOpen, setPanicOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [incidentReportOpen, setIncidentReportOpen] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);

  const handleLogin = (email) => {
    setUserEmail(email);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUserEmail("");
    setPanicOpen(false);
    setChatbotOpen(false);
    setIncidentReportOpen(false);
    setComplaintOpen(false);
    setMobileMenuOpen(false);
  };

  const openPanicMode = () => {
    setPanicOpen(true);
    setMobileMenuOpen(false);
  };

  const openChatbot = () => {
    setChatbotOpen(true);
    setIncidentReportOpen(false);
    setComplaintOpen(false);
    setPanicOpen(false);
    setMobileMenuOpen(false);
  };

  const openIncidentReport = () => {
    setIncidentReportOpen(true);
    setChatbotOpen(false);
    setComplaintOpen(false);
    setPanicOpen(false);
    setMobileMenuOpen(false);
  };

  const openComplaint = () => {
    setComplaintOpen(true);
    setChatbotOpen(false);
    setIncidentReportOpen(false);
    setPanicOpen(false);
    setMobileMenuOpen(false);
  };

  const goHome = () => {
    setChatbotOpen(false);
    setIncidentReportOpen(false);
    setComplaintOpen(false);
    setPanicOpen(false);
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  if (complaintOpen) {
    return (
      <div className="feature-screen">
        <button className="feature-back" onClick={goHome}>
          <ArrowLeft size={18} />
          Back to Home
        </button>
        <ComplaintGenerator onBack={goHome} />
      </div>
    );
  }

  if (incidentReportOpen) {
    return (
      <div className="feature-screen">
        <button className="feature-back" onClick={goHome}>
          <ArrowLeft size={18} />
          Back to Home
        </button>
        <IncidentReport onBack={goHome} />
      </div>
    );
  }

  if (chatbotOpen) {
    return (
      <div className="feature-screen">
        <button className="feature-back" onClick={goHome}>
          <ArrowLeft size={18} />
          Back to Home
        </button>
        <Chatbot />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <style>{`
        * { box-sizing: border-box; }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 25px;
        }

        body {
          margin: 0;
          background: #080812;
          color: #f4f2ff;
          font-family: Inter, Arial, sans-serif;
        }

        button { font: inherit; }

        .app-shell {
          min-height: 100vh;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(111,66,193,.16), transparent 42%),
            #080812;
          overflow: hidden;
        }

        .navbar {
          width: 100%;
          max-width: 1250px;
          margin: auto;
          min-height: 82px;
          padding: 16px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,.07);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -.7px;
          color: white;
        }

        .brand-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#9a69ff,#5630b9);
          border-radius: 12px;
          box-shadow: 0 0 25px rgba(140,90,255,.25);
        }

        .brand span { color: #a985ff; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .nav-links a {
          color: #aaa6bd;
          font-size: 12px;
          text-decoration: none;
          transition: .2s;
        }

        .nav-links a:hover { color: white; }

        .nav-actions {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .btn {
          border: 0;
          border-radius: 10px;
          padding: 12px 17px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          transition: .2s ease;
        }

        .btn:hover { transform: translateY(-2px); }

        .btn-primary {
          color: white;
          background: linear-gradient(135deg,#9567ff,#6338c9);
        }

        .btn-outline {
          color: #ddd2ff;
          background: rgba(145,105,255,.08);
          border: 1px solid rgba(166,130,255,.3);
        }

        .btn-danger {
          color: white;
          background: linear-gradient(135deg,#ed5575,#a92c59);
        }

        .menu-toggle { display: none; }

        .hero {
          max-width: 1250px;
          margin: auto;
          padding: 105px 28px 100px;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 55px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #bba2ff;
          border: 1px solid rgba(170,130,255,.28);
          background: rgba(143,101,255,.09);
          border-radius: 30px;
          padding: 9px 14px;
          font-size: 11px;
          letter-spacing: 1.4px;
          font-weight: 800;
        }

        .eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #a47cff;
          box-shadow: 0 0 12px #a47cff;
        }

        .hero h1 {
          font-size: clamp(48px,6.5vw,78px);
          line-height: 1.04;
          letter-spacing: -4px;
          margin: 25px 0 22px;
          max-width: 700px;
        }

        .gradient-text {
          background: linear-gradient(90deg,#bd9dff,#8154e9);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero-description {
          color: #aaa6bc;
          font-size: 16px;
          line-height: 1.85;
          max-width: 560px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .hero-note {
          color: #77738a;
          font-size: 11px;
          margin-top: 22px;
        }

        .radar-card {
          min-height: 390px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          border: 1px solid rgba(170,130,255,.18);
          border-radius: 28px;
          background:
            radial-gradient(circle at center,rgba(122,77,218,.17),transparent 65%),
            rgba(255,255,255,.018);
          overflow: hidden;
        }

        .radar-circle {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          border: 1px solid rgba(160,120,255,.34);
          position: relative;
          display: grid;
          place-items: center;
          background: repeating-radial-gradient(circle,transparent 0 39px,rgba(155,116,255,.15) 40px 41px);
        }

        .radar-circle:before, .radar-circle:after {
          content: "";
          position: absolute;
          background: rgba(160,120,255,.19);
        }

        .radar-circle:before { height: 100%; width: 1px; }
        .radar-circle:after { width: 100%; height: 1px; }

        .radar-sweep {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: conic-gradient(from 0deg,transparent 0deg,rgba(147,105,255,.22) 65deg,transparent 100deg);
          animation: radar-spin 5s linear infinite;
        }

        @keyframes radar-spin {
          to { transform: rotate(360deg); }
        }

        .radar-core {
          z-index: 2;
          width: 76px;
          height: 76px;
          display: grid;
          place-items: center;
          border-radius: 23px;
          background: linear-gradient(135deg,#9b72ff,#5731b4);
          box-shadow: 0 0 50px rgba(137,91,255,.48);
        }

        .radar-point {
          position: absolute;
          z-index: 3;
          width: 11px;
          height: 11px;
          background: #c2a8ff;
          border-radius: 50%;
          box-shadow: 0 0 15px #a783ff;
        }

        .point-one { top: 42px; right: 75px; }
        .point-two { bottom: 60px; left: 55px; }
        .point-three { top: 135px; right: 5px; }

        .radar-label {
          position: absolute;
          bottom: 25px;
          font-size: 10px;
          color: #a69abf;
          letter-spacing: 2px;
        }

        .section {
          max-width: 1250px;
          margin: auto;
          padding: 85px 28px;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .section-kicker {
          color: #a98aff;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .section-heading h2 {
          font-size: clamp(30px,4vw,44px);
          letter-spacing: -1.8px;
          margin: 14px 0;
        }

        .section-heading p {
          color: #9691a9;
          max-width: 610px;
          margin: auto;
          line-height: 1.8;
          font-size: 14px;
        }

        .threat-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 16px;
        }

        .threat-card {
          height: 100%;
          background: rgba(255,255,255,.025);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 18px;
          padding: 25px 21px;
          transition: .25s;
        }

        .threat-card:hover {
          transform: translateY(-5px);
          border-color: rgba(162,124,255,.42);
          background: rgba(139,100,255,.06);
        }

        .threat-number { color: #777087; font-size: 11px; }

        .threat-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          color: #b99cff;
          background: rgba(149,106,255,.13);
          margin: 24px 0 18px;
        }

        .threat-card h3 { font-size: 17px; margin: 0 0 12px; }

        .threat-card p {
          font-size: 12px;
          color: #9893a9;
          line-height: 1.8;
          min-height: 88px;
        }

        .threat-tag {
          font-size: 9px;
          color: #b89cff;
          letter-spacing: 1px;
          font-weight: 800;
        }

        .radar-section {
          border-top: 1px solid rgba(255,255,255,.06);
          border-bottom: 1px solid rgba(255,255,255,.06);
          background: rgba(255,255,255,.014);
        }

        .signal-grid {
          max-width: 950px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .signal {
          display: flex;
          gap: 15px;
          padding: 22px;
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 15px;
          background: rgba(255,255,255,.02);
        }

        .signal-icon {
          color: #ae8cff;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .signal h3 { font-size: 14px; margin: 0 0 7px; }

        .signal p {
          font-size: 12px;
          color: #9994aa;
          line-height: 1.7;
          margin: 0;
        }

        .panic-banner {
          max-width: 1100px;
          margin: auto;
          padding: 50px 28px;
          border: 1px solid rgba(170,120,255,.25);
          border-radius: 25px;
          background: radial-gradient(ellipse at right,rgba(131,84,231,.2),transparent 60%),#11101e;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .panic-banner h2 { font-size: 32px; margin: 12px 0; }

        .panic-banner p {
          color: #aaa4bd;
          font-size: 13px;
          line-height: 1.8;
          max-width: 570px;
        }

        .mission {
          text-align: center;
          max-width: 760px;
          margin: auto;
          padding: 100px 25px;
        }

        .mission h2 { font-size: 35px; letter-spacing: -1px; }

        .mission p {
          color: #a19bb0;
          font-size: 14px;
          line-height: 1.9;
        }

        .footer {
          padding: 30px 25px;
          border-top: 1px solid rgba(255,255,255,.07);
          text-align: center;
          color: #777287;
          font-size: 11px;
        }

        .feature-screen {
          min-height: 100vh;
          background: #080812;
        }

        .feature-back {
          position: fixed;
          top: 15px;
          left: 18px;
          z-index: 1000;
          border: 1px solid rgba(180,150,255,.3);
          background: #171326;
          color: #e6ddff;
          padding: 11px 15px;
          border-radius: 10px;
          display: flex;
          gap: 8px;
          align-items: center;
          cursor: pointer;
        }

        .user-label {
          max-width: 130px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: #aaa6bd;
          font-size: 11px;
        }

        @media(max-width:950px) {
          .nav-links { gap: 12px; }
          .nav-links a { font-size: 11px; }
          .threat-grid { grid-template-columns: repeat(2,1fr); }
          .hero { gap: 25px; }
        }

        @media(max-width:700px) {
          .navbar { padding: 15px 18px; }

          .menu-toggle {
            display: grid;
            place-items: center;
            border: 1px solid rgba(255,255,255,.12);
            color: white;
            background: transparent;
            border-radius: 9px;
            width: 40px;
            height: 40px;
          }

          .nav-links {
            display: none;
            position: absolute;
            z-index: 20;
            top: 75px;
            left: 12px;
            right: 12px;
            padding: 20px;
            border: 1px solid rgba(255,255,255,.1);
            border-radius: 15px;
            background: #141222;
            flex-direction: column;
            align-items: stretch;
          }

          .nav-links.mobile-open { display: flex; }
          .nav-links a { font-size: 14px; padding: 8px; }

          .nav-actions { display: none; }

          .hero {
            padding: 75px 22px;
            grid-template-columns: 1fr;
          }

          .hero h1 { letter-spacing: -2.5px; }
          .radar-card { min-height: 330px; }
          .radar-circle { width: 245px; height: 245px; }
          .section { padding: 65px 20px; }
          .threat-grid { grid-template-columns: 1fr; }
          .threat-card p { min-height: auto; }
          .signal-grid { grid-template-columns: 1fr; }

          .panic-banner {
            margin: 0 18px;
            padding: 30px 22px;
            flex-direction: column;
            align-items: flex-start;
          }

          .panic-banner h2 { font-size: 27px; }
          .mission { padding: 70px 22px; }
        }

        @media(prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .radar-sweep { animation: none; }
        }
      `}</style>

      <header className="navbar">
        <a href="#home" className="brand" style={{ textDecoration: "none" }}>
          <div className="brand-icon">
            <Shield size={22} color="white" />
          </div>
          BREAK<span>THE</span>HOOK
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <a href="#threats" onClick={() => setMobileMenuOpen(false)}>Threats</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="#mission" onClick={() => setMobileMenuOpen(false)}>Our mission</a>
          <a href="#home" onClick={(e) => { e.preventDefault(); openChatbot(); }}>AI Assistant</a>
          <a href="#home" onClick={(e) => { e.preventDefault(); openIncidentReport(); }}>Incident Report</a>
          <a href="#home" onClick={(e) => { e.preventDefault(); openComplaint(); }}>Complaint Generator</a>
        </nav>

        <div className="nav-actions">
          <span className="user-label" title={userEmail}>{userEmail}</span>
          <button className="btn btn-outline" onClick={openChatbot}>
            <MessageCircle size={15} />
            AI Assistant
          </button>
          <button className="btn btn-danger" onClick={openPanicMode}>
            <Zap size={15} />
            Panic Mode
          </button>
          <button className="btn btn-outline" onClick={handleLogout} title="Logout">
            <LogOut size={15} />
          </button>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              AI-POWERED DIGITAL SAFETY COMPANION
            </div>

            <h1>
              Don't fall for
              <br />
              the <span className="gradient-text">hook.</span>
            </h1>

            <p className="hero-description">
              Scammers are using AI to manipulate trust, clone voices and
              create fear. BreakTheHook helps you pause, recognise warning
              signs and take your next safe step.
            </p>

            <div className="hero-buttons">
              <button className="btn btn-danger" onClick={openPanicMode}>
                <Zap size={17} />
                Enter Panic Mode
                <ArrowUpRight size={16} />
              </button>

              <button className="btn btn-outline" onClick={openChatbot}>
                <MessageCircle size={17} />
                AI Safety Assistant
              </button>
            </div>

            <div className="hero-buttons" style={{ marginTop: 12 }}>
              <button className="btn btn-outline" onClick={openIncidentReport}>
                <FileText size={16} />
                Incident Report
              </button>

              <button className="btn btn-outline" onClick={openComplaint}>
                <ShieldCheck size={16} />
                Complaint Generator
              </button>
            </div>

            <p className="hero-note">
              YOUR SAFETY STARTS WITH ONE PAUSE. VERIFY BEFORE YOU TRUST.
            </p>
          </motion.div>

          <motion.div
            className="radar-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="radar-circle">
              <div className="radar-sweep" />
              <span className="radar-point point-one" />
              <span className="radar-point point-two" />
              <span className="radar-point point-three" />
              <div className="radar-core">
                <ShieldCheck size={38} color="white" />
              </div>
            </div>
            <div className="radar-label">THREAT AWARENESS SYSTEM</div>
          </motion.div>
        </section>

        <section className="section" id="threats">
          <motion.div
            className="section-heading"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="section-kicker">KNOW THE THREATS</div>
            <h2>
              Understand the <span className="gradient-text">hook.</span>
            </h2>
            <p>
              Modern scams exploit human emotions and digital trust.
              Understanding their tactics is the first step towards staying safe.
            </p>
          </motion.div>

          <div className="threat-grid">
            {threats.map((threat, index) => {
              const Icon = threat.icon;

              return (
                <motion.article
                  className="threat-card"
                  key={threat.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.12, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="threat-number">{threat.number}</div>
                  <div className="threat-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{threat.title}</h3>
                  <p>{threat.description}</p>
                  <div className="threat-tag">{threat.tag}</div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="radar-section" id="how-it-works">
          <div className="section">
            <motion.div
              className="section-heading"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="section-kicker">HOOK RADAR</div>
              <h2>
                Four signals. <span className="gradient-text">One warning.</span>
              </h2>
              <p>
                Watch out for common manipulation patterns. One or more of
                these signals should prompt you to stop and independently verify.
              </p>
            </motion.div>

            <div className="signal-grid">
              {radarSignals.map((signal, index) => (
                <motion.div
                  className="signal"
                  key={signal.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.1, duration: 0.55 }}
                >
                  <div className="signal-icon">
                    {index === 0 && <Fingerprint size={22} />}
                    {index === 1 && <Activity size={22} />}
                    {index === 2 && <Radio size={22} />}
                    {index === 3 && <LockKeyhole size={22} />}
                  </div>
                  <div>
                    <h3>{signal.title}</h3>
                    <p>{signal.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <motion.div
            className="panic-banner"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div>
              <div className="section-kicker">NEED HELP RIGHT NOW?</div>
              <h2>
                Pause. Breathe. <span className="gradient-text">Break the hook.</span>
              </h2>
              <p>
                If someone is threatening you, demanding money or pressuring
                you to act immediately, stop the interaction. Use Panic Mode
                to access a safe response and practical next steps.
              </p>
            </div>

            <button className="btn btn-danger" onClick={openPanicMode}>
              <Zap size={18} />
              Open Panic Mode
              <ArrowUpRight size={16} />
            </button>
          </motion.div>
        </section>

        <motion.section
          className="mission"
          id="mission"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="section-kicker">OUR MISSION</div>
          <h2>
            Technology should protect <span className="gradient-text">trust.</span>
          </h2>
          <p>
            BreakTheHook is designed to help people recognise manipulation,
            respond calmly and reach the right support when facing
            AI-enabled scams. It is a safety companion, not a substitute
            for official verification or law enforcement.
          </p>

          <div className="hero-buttons" style={{ justifyContent: "center" }}>
            <button className="btn btn-outline" onClick={openChatbot}>
              <MessageCircle size={16} />
              Talk to AI Assistant
            </button>
            <button className="btn btn-outline" onClick={openIncidentReport}>
              <FileText size={16} />
              Create Incident Report
            </button>
            <button className="btn btn-outline" onClick={openComplaint}>
              <ShieldCheck size={16} />
              Generate Complaint
            </button>
          </div>
        </motion.section>
      </main>

      <footer className="footer">
        <div
          className="brand"
          style={{ justifyContent: "center", marginBottom: 12 }}
        >
          <div className="brand-icon">
            <Shield size={19} color="white" />
          </div>
          BREAK<span>THE</span>HOOK
        </div>

        <p>Pause before you pay. Verify before you trust.</p>
        <p>
          If you experience financial cyber fraud in India, call 1930
          immediately or report through cybercrime.gov.in.
        </p>
        <p>© 2026 BreakTheHook. Built for digital safety.</p>
        <button
          className="btn btn-outline"
          onClick={handleLogout}
          style={{ marginTop: 10 }}
        >
          <LogOut size={15} />
          Logout
        </button>
      </footer>

      {panicOpen && (
        <PanicMode onClose={() => setPanicOpen(false)} />
      )}
    </div>
  );
}

export default App;
