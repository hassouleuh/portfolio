import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react'; // <--- NOUVEAU
import ProjetCard from './ProjetCard';
import Sae5G from "./pages/sae_5G";

// --- COMPOSANT : ÉCRITURE LETTRE PAR LETTRE ---
const TypeWriterLine = ({ text, delay = 0, customColor = "white" }) => {
  const letters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03, delayChildren: delay } },
  };
  const child = { visible: { opacity: 1, transition: { duration: 0.01 } }, hidden: { opacity: 0 } };

  return (
    <motion.span variants={container} initial="hidden" animate="visible" style={{ color: customColor }}>
      {letters.map((letter, index) => (
        <motion.span key={index} variants={child}>{letter}</motion.span>
      ))}
    </motion.span>
  );
};

// --- COMPOSANT : PASSWORD GATE ---
const PasswordGate = ({ onCorrectPassword, accentColor }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const MASTER_PASSWORD = "RT2026";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === MASTER_PASSWORD) {
      onCorrectPassword();
    } else {
      setError(true);
      setInput('');
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617', fontFamily: "'Fira Code', monospace" }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#1e1e2e', padding: '40px', borderRadius: '12px', border: `1px solid ${error ? '#ff5555' : 'rgba(0, 242, 255, 0.2)'}`, textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', maxWidth: '400px', width: '90%' }}>
        <div style={{ color: accentColor, marginBottom: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>// ACCESS_RESTRICTED</div>
        <p style={{ color: '#6272a4', fontSize: '0.85rem', marginBottom: '30px' }}>Système sécurisé. Entrez la passphrase.</p>
        <form onSubmit={handleSubmit}>
          <input type="password" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Passphrase..." autoFocus style={{ width: '100%', padding: '12px', borderRadius: '4px', border: 'none', backgroundColor: '#0f172a', color: 'white', marginBottom: '20px', outline: `1px solid ${accentColor}`, textAlign: 'center', boxSizing: 'border-box' }} />
          <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: accentColor, color: '#020617', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>UNLOCK_SYSTEM</button>
        </form>
        <AnimatePresence>{error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ color: '#ff5555', marginTop: '15px', fontSize: '0.8rem' }}>Invalid Credentials.</motion.p>}</AnimatePresence>
      </motion.div>
    </div>
  );
};

// --- COMPOSANT : PAGE ADMIN ---
const AdminDashboard = ({ accentColor }) => {
  return (
    <div style={{ padding: '120px 40px', textAlign: 'left', maxWidth: '900px', margin: '0 auto', fontFamily: "'Fira Code', monospace" }}>
      <h2 style={{ color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '20px' }}>// ADMIN_DASHBOARD</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px' }}>
        <div style={{ background: '#1e1e2e', padding: '25px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 style={{ color: '#6272a4', fontSize: '0.8rem', margin: 0 }}>TRAFIC RÉSEAU</h3>
          <p style={{ fontSize: '1.8rem', margin: '10px 0', color: 'white' }}>LIVE_DATA</p>
          <p style={{ fontSize: '0.7rem', color: accentColor }}>Vérifiez Vercel Analytics pour les chiffres réels.</p>
        </div>
        <div style={{ background: '#1e1e2e', padding: '25px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 style={{ color: '#6272a4', fontSize: '0.8rem', margin: 0 }}>STATUS SYSTÈME</h3>
          <p style={{ fontSize: '1.8rem', margin: '10px 0', color: '#50fa7b' }}>ONLINE</p>
          <p style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>SSL Secure Core v.2.4</p>
        </div>
      </div>
      <Link to="/" style={{ display: 'inline-block', marginTop: '40px', color: accentColor, textDecoration: 'none' }}>&lt;-- Retour au Terminal</Link>
    </div>
  );
};

// --- TERMINAL HEADER ---
const TerminalHeader = ({ accentColor }) => {
  const syntax = { keyword: "#ff79c6", variable: "#50fa7b", string: "#f1fa8c", function: "#8be9fd", comment: "#6272a4" };
  return (
    <section style={{ display: 'flex', justifyContent: 'center', padding: '160px 20px 60px 20px' }}>
      <div style={{ width: '100%', maxWidth: '850px', background: '#282a36', borderRadius: '10px', border: '1px solid rgba(0, 242, 255, 0.2)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', overflow: 'hidden', fontFamily: "'Fira Code', 'Courier New', monospace" }}>
        <div style={{ background: '#44475a', padding: '12px 18px', display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5555' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f1fa8c' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#50fa7b' }}></div>
        </div>
        <div style={{ padding: '30px', minHeight: '220px', textAlign: 'left', fontSize: '1.1rem', lineHeight: '1.7' }}>
          <p style={{ margin: '5px 0' }}><span style={{ color: accentColor }}>λ </span><TypeWriterLine text="const " delay={0.5} customColor={syntax.keyword} /><TypeWriterLine text="name " delay={0.8} customColor={syntax.variable} /><TypeWriterLine text='= "YANIS DJELASSI";' delay={1.2} customColor={syntax.string} /></p>
          <p style={{ margin: '5px 0' }}><span style={{ color: accentColor }}>λ </span><TypeWriterLine text="const " delay={2.5} customColor={syntax.keyword} /><TypeWriterLine text="role " delay={2.8} customColor={syntax.variable} /><TypeWriterLine text='= "Alternant Réseau @ Elior France";' delay={3.2} customColor={syntax.string} /></p>
          <p style={{ margin: '20px 0 5px 0' }}><TypeWriterLine text="console" delay={5} customColor={syntax.function} /><TypeWriterLine text=".log(" delay={5.5} customColor="white" /><TypeWriterLine text="'Welcome to my portfolio!'" delay={6} customColor={syntax.string} /><TypeWriterLine text=");" delay={7.5} customColor="white" /></p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 8.5 }} style={{ color: syntax.comment }}>// System initialized. Enjoy your visit.</motion.p>
        </div>
      </div>
    </section>
  );
};

// --- COMPOSANT HOME ---
const Home = ({ projects, skills, accentColor }) => {
  const [modalData, setModalData] = useState(null);
  return (
    <>
      <TerminalHeader accentColor={accentColor} />
      <section id="about" style={{ maxWidth: '850px', margin: '0 auto 100px auto', padding: '0 20px', textAlign: 'left' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={{ fontSize: '1.8rem', color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '20px', marginBottom: '30px' }}>QUI SUIS-JE ?</h2>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '30px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', lineHeight: '1.8', color: '#e2e8f0' }}>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>Passionné par les infrastructures réseaux et la cybersécurité, je suis actuellement <strong>alternant ingénieur réseau chez Elior France</strong> (EPISEN).</p>
          </div>
        </motion.div>
      </section>
      <section id="skills" style={{ maxWidth: '1100px', margin: '0 auto 120px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '40px', color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '20px' }}>// TECH_STACK</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {Object.entries(skills).map(([key, data]) => (
            <motion.div key={key} whileHover={{ scale: 1.02 }} onClick={() => setModalData(data)} style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '25px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', textAlign: 'left' }}>
              <h3 style={{ color: accentColor, margin: '0 0 10px 0' }}>{data.title}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>{data.list.slice(0, 3).map(s => <span key={s} style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'rgba(0, 242, 255, 0.05)', borderRadius: '4px', color: '#cbd5e1' }}>{s}</span>)}</div>
            </motion.div>
          ))}
        </div>
      </section>
      <section id="projets" style={{ marginBottom: '100px' }}>
        <div style={{ width: '100%', overflow: 'hidden', padding: '20px 0' }}><motion.div style={{ display: 'flex', gap: '30px', width: 'max-content' }} animate={{ x: [0, -2000] }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>{[...projects, ...projects].map((p, i) => <ProjetCard key={i} titre={p.titre} categorie={p.cat} id={p.id} />)}</motion.div></div>
      </section>
      <AnimatePresence>
        {modalData && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(2, 6, 23, 0.9)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={() => setModalData(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#0f172a', padding: '40px', borderRadius: '12px', maxWidth: '500px', width: '90%', border: '1px solid ' + accentColor }}>
              <h2 style={{ color: accentColor }}>{modalData.title}</h2><p style={{ color: '#e2e8f0' }}>{modalData.desc}</p><button onClick={() => setModalData(null)} style={{ marginTop: '30px', background: 'transparent', border: `1px solid ${accentColor}`, padding: '10px 25px', color: accentColor, fontWeight: 'bold', cursor: 'pointer' }}>FERMER</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- APP PRINCIPAL ---
function App() {
  const accentColor = "#00f2ff";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("yanis14.djelassi@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const projects = [
    { id: 'sae_5G', titre: "Réseaux Mobiles & 5G", cat: "SAE Télécom" }, { id: 'elior', titre: "Migration IP", cat: "Elior France" }, { id: 'multisite', titre: "Infrastructure", cat: "Réseau" }
  ];

  const skillsDetails = {
    reseau: { title: "// RÉSEAUX", desc: "Supervision Elior France.", list: ["IPv4/IPv6", "OSPF", "Cisco CLI"] }, cyber: { title: "// CYBERSÉCURITÉ", desc: "Analyse offensive.", list: ["Kali Linux", "Metasploit", "Nmap"] }, telecom: { title: "// TÉLÉCOMS", desc: "Signaux et RF.", list: ["SDR", "GNU Radio", "5G"] }
  };

  if (!isAuthenticated) {
    return <PasswordGate onCorrectPassword={() => setIsAuthenticated(true)} accentColor={accentColor} />;
  }

  return (
    <Router>
      <div style={{ backgroundColor: '#020617', color: 'white', minHeight: '100vh', width: '100vw' }}>
        <nav style={{ position: 'fixed', top: 0, width: '100%', zIndex: 100, background: 'rgba(2, 6, 23, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0, 242, 255, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 40px', boxSizing: 'border-box' }}>
          <Link to="/" style={{ textDecoration: 'none', fontWeight: '700', fontSize: '1.3rem', color: accentColor, letterSpacing: '1px' }}>YANIS <span style={{color: 'white'}}>.RT</span></Link>
          <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.85rem', fontWeight: '500' }}>HOME</Link>
            <Link to="/admin" style={{ textDecoration: 'none', color: '#6272a4', fontSize: '0.85rem' }}>ADMIN</Link>
            <a href="https://linkedin.com/in/ydjelassi" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.85rem' }}>LINKEDIN</a>
            <a href="/cv.pdf" download style={{ textDecoration: 'none', color: accentColor, fontSize: '0.85rem', border: `1px solid ${accentColor}`, padding: '6px 14px', borderRadius: '4px' }}>CV.PDF</a>
            <button onClick={copyEmail} style={{ background: accentColor, border: 'none', color: '#020617', padding: '7px 16px', borderRadius: '4px', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}>{emailCopied ? 'COPIÉ !' : 'CONTACT'}</button>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home projects={projects} skills={skillsDetails} accentColor={accentColor} />} />
          <Route path="/admin" element={<AdminDashboard accentColor={accentColor} />} />
          <Route path="/projet/sae_5G" element={<Sae5G />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}

export default App;