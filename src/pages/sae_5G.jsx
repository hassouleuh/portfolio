import React from 'react';
import { Link } from 'react-router-dom';

function Sae5G() {
  // Le style inline garantit que le texte n'est pas caché sous la navbar
  return (
    <div style={{ 
      backgroundColor: '#020617', 
      minHeight: '100vh', 
      width: '100vw',
      color: 'white',
      paddingTop: '150px', // On pousse le contenu vers le bas
      textAlign: 'center',
      fontFamily: 'sans-serif'
    }}>
      <Link to="/" style={{ color: '#00f2ff', fontWeight: 'bold', textDecoration: 'none' }}>
        ← RETOUR AU PORTFOLIO
      </Link>
      
      <h1 style={{ fontSize: '3rem', color: '#00f2ff', marginTop: '40px' }}>
        SAE : RÉSEAUX MOBILES & 5G
      </h1>
      
      <div style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'left', padding: '0 20px' }}>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
          Si tu vois ce message, la page est bien connectée !
        </p>
        <ul style={{ color: '#94a3b8', marginTop: '20px' }}>
          [cite_start]<li>Étude des architectures Coeur de Réseau. [cite: 33]</li>
          [cite_start]<li>Configuration de routeurs 5G industriels. [cite: 29]</li>
          [cite_start]<li>Analyse de la QoS et QoE. [cite: 9]</li>
        </ul>
      </div>
    </div>
  );
}

export default Sae5G;