import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProjetCard from './ProjetCard';
import Sae5G from "./pages/sae_5G";

// --- COMPOSANT : ÉCRITURE LETTRE PAR LETTRE ---
const TypeWriterLine = ({ text, delay = 0, customColor = "white" }) => {
  const letters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    },
  };
  const child = {
    visible: { opacity: 1, transition: { duration: 0.01 } },
    hidden: { opacity: 0 },
  };

  return (
    <motion.span variants={container} initial="hidden" animate="visible" style={{ color: customColor }}>
      {letters.map((letter, index) => (
        <motion.span key={index} variants={child}>{letter}</motion.span>
      ))}
    </motion.span>
  );
};

// --- TERMINAL HEADER ---
const TerminalHeader = ({ accentColor }) => {
  const syntax = {
    keyword: "#ff79c6", // Rose
    variable: "#50fa7b", // Vert
    string: "#f1fa8c",   // Jaune
    function: "#8be9fd", // Bleu
    comment: "#6272a4"   // Gris
  };

  return (
    <section style={{ display: 'flex', justifyContent: 'center', padding: '160px 20px 60px 20px' }}>
      <div style={{
        width: '100%', maxWidth: '850px', background: '#282a36', borderRadius: '10px',
        border: '1px solid rgba(0, 242, 255, 0.2)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        overflow: 'hidden', fontFamily: "'Fira Code', 'Courier New', monospace"
      }}>
        <div style={{ background: '#44475a', padding: '12px 18px', display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5555' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f1fa8c' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#50fa7b' }}></div>
        </div>
        <div style={{ padding: '30px', minHeight: '220px', textAlign: 'left', fontSize: '1.1rem', lineHeight: '1.7' }}>
          <p style={{ margin: '5px 0' }}>
            <span style={{ color: accentColor }}>λ </span>
            <TypeWriterLine text="const " delay={0.5} customColor={syntax.keyword} />
            <TypeWriterLine text="name " delay={0.8} customColor={syntax.variable} />
            <TypeWriterLine text='= "YANIS DJELASSI";' delay={1.2} customColor={syntax.string} />
          </p>
          <p style={{ margin: '5px 0' }}>
            <span style={{ color: accentColor }}>λ </span>
            <TypeWriterLine text="const " delay={2.5} customColor={syntax.keyword} />
            <TypeWriterLine text="role " delay={2.8} customColor={syntax.variable} />
            <TypeWriterLine text='= "Alternant Réseau @ Elior France";' delay={3.2} customColor={syntax.string} />
          </p>
          <p style={{ margin: '5px 0' }}>
            <span style={{ color: accentColor }}>λ </span>
            <TypeWriterLine text="const " delay={4.5} customColor={syntax.keyword} />
            <TypeWriterLine text="study " delay={4.8} customColor={syntax.variable} />
            <TypeWriterLine text='= "Étudiant Ingénieur EPISEN";' delay={5.2} customColor={syntax.string} />
          </p>
          <p style={{ margin: '20px 0 5px 0' }}>
            <TypeWriterLine text="console" delay={7} customColor={syntax.function} />
            <TypeWriterLine text=".log(" delay={7.5} customColor="white" />
            <TypeWriterLine text="'Welcome to my portfolio!'" delay={8} customColor={syntax.string} />
            <TypeWriterLine text=");" delay={9.5} customColor="white" />
          </p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 10.5 }} style={{ color: syntax.comment }}>
            // System initialized. Enjoy your visit.
          </motion.p>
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
          <h2 style={{ fontSize: '1.8rem', color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '20px', marginBottom: '30px' }}>
            QUI SUIS-JE ?
          </h2>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '30px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', lineHeight: '1.8', color: '#e2e8f0' }}>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>
              Passionné par les infrastructures réseaux et la cybersécurité, je suis actuellement 
              <strong> alternant ingénieur réseau chez Elior France</strong> tout en poursuivant mon cursus 
              à l'<strong>EPISEN</strong>. 
            </p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
                <span style={{ color: accentColor, fontSize: '0.9rem' }}>📍 Épinay-sous-Sénart, France</span>
                <span style={{ color: accentColor, fontSize: '0.9rem' }}>🎓 EPISEN (Ingénieur)</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="skills" style={{ maxWidth: '1100px', margin: '0 auto 120px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '40px', color: accentColor, borderLeft: `4px solid ${accentColor}`, paddingLeft: '20px' }}>// TECH_STACK</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {Object.entries(skills).map(([key, data]) => (
            <motion.div key={key} whileHover={{ scale: 1.02 }} onClick={() => setModalData(data)}
              style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '25px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', textAlign: 'left' }}>
              <h3 style={{ color: accentColor, margin: '0 0 10px 0' }}>{data.title}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {data.list.slice(0, 3).map(s => <span key={s} style={{ fontSize: '0.7rem', padding: '3px 8px', background: 'rgba(0, 242, 255, 0.05)', border: '1px solid rgba(0, 242, 255, 0.2)', borderRadius: '4px', color: '#cbd5e1' }}>{s}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projets" style={{ marginBottom: '100px' }}>
        <div style={{ width: '100%', overflow: 'hidden', padding: '20px 0' }}>
          <motion.div style={{ display: 'flex', gap: '30px', width: 'max-content' }} animate={{ x: [0, -2000] }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>
            {[...projects, ...projects].map((p, i) => <ProjetCard key={i} titre={p.titre} categorie={p.cat} id={p.id} />)}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {modalData && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(2, 6, 23, 0.9)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={() => setModalData(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: '#0f172a', padding: '40px', borderRadius: '12px', maxWidth: '500px', width: '90%', border: '1px solid ' + accentColor }}>
              <h2 style={{ color: accentColor }}>{modalData.title}</h2>
              <p style={{ color: '#e2e8f0' }}>{modalData.desc}</p>
              <button onClick={() => setModalData(null)} style={{ marginTop: '30px', background: 'transparent', border: `1px solid ${accentColor}`, padding: '10px 25px', color: accentColor, fontWeight: 'bold', cursor: 'pointer' }}>FERMER</button>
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
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("yanis14.djelassi@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const projects = [
    { id: 'sae_5G', titre: "Réseaux Mobiles & 5G", cat: "SAE Télécom" }, 
    { id: 'elior', titre: "Migration IP (12 000 scopes)", cat: "Elior France" },
    { id: 'multisite', titre: "Réseau multi-site chiffré", cat: "Infrastructure" },
    { id: 'java', titre: "Messagerie Java chiffrée", cat: "Développement" },
    { id: 'audit', titre: "Audit Sécurité (Purple Team)", cat: "Cybersécurité" },
    { id: 'web', titre: "Site E-commerce Full-Stack", cat: "Web" }
  ];

  const skillsDetails = {
    reseau: { title: "// RÉSEAUX", desc: "Supervision Elior France.", list: ["IPv4/IPv6", "OSPF", "Cisco CLI", "InfoBlox"] },
    cyber: { title: "// CYBERSÉCURITÉ", desc: "Analyse offensive.", list: ["Kali Linux", "Metasploit", "Nmap"] },
    system: { title: "// SYSTÈMES", desc: "Virtualisation et Admin.", list: ["Linux", "Windows Server", "Docker"] },
    prog: { title: "// PROGRAMMATION", desc: "Automatisation et Scripting.", list: ["Python", "Bash", "Java"] },
    telecom: { title: "// TÉLÉCOMS", desc: "Signaux et RF.", list: ["SDR", "GNU Radio", "5G"] }
  };

  return (
    <Router>
      <div style={{ backgroundColor: '#020617', color: 'white', minHeight: '100vh', width: '100vw' }}>
        
        {/* NAVBAR OPTIMISÉE */}
        <nav style={{ 
            position: 'fixed', top: 0, width: '100%', zIndex: 100, 
            background: 'rgba(2, 6, 23, 0.9)', backdropFilter: 'blur(10px)', 
            borderBottom: '1px solid rgba(0, 242, 255, 0.15)', 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '12px 40px', boxSizing: 'border-box' 
        }}>
          <Link to="/" style={{ textDecoration: 'none', fontWeight: '700', fontSize: '1.3rem', color: accentColor, letterSpacing: '1px' }}>
            YANIS <span style={{color: 'white'}}>.RT</span>
          </Link>
          
          <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.85rem', fontWeight: '500' }}>HOME</Link>
            
            {/* LINKEDIN DANS NAV */}
            <a href="https://linkedin.com/in/ydjelassi" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.85rem' }}>
              LINKEDIN
            </a>

            {/* DOWNLOAD CV DANS NAV */}
            <a href="/cv.pdf" download style={{ 
                textDecoration: 'none', color: accentColor, fontSize: '0.85rem', 
                border: `1px solid ${accentColor}`, padding: '6px 14px', borderRadius: '4px' 
            }}>
              CV.PDF
            </a>

            {/* CONTACT / EMAIL COPIER DANS NAV */}
            <button onClick={copyEmail} style={{ 
                background: accentColor, border: 'none', color: '#020617', 
                padding: '7px 16px', borderRadius: '4px', fontWeight: '700', 
                cursor: 'pointer', fontSize: '0.85rem', position: 'relative'
            }}>
              {emailCopied ? 'COPIÉ !' : 'CONTACT'}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home projects={projects} skills={skillsDetails} accentColor={accentColor} />} />
          <Route path="/projet/sae_5G" element={<Sae5G />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;