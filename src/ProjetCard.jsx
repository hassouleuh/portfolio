import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function ProjetCard({ titre, categorie, id }) {
  return (
    /* L'identifiant 'id' permet de créer un lien dynamique vers /projet/elior, /projet/java, etc. */
    <Link to={`/projet/${id}`} style={{ textDecoration: 'none' }}>
      <motion.div 
        whileHover={{ 
          y: -5, 
          boxShadow: "0px 0px 20px rgba(0, 242, 255, 0.3)", 
          borderColor: "#00f2ff" 
        }}
        style={{ 
          border: '1px solid rgba(0, 242, 255, 0.2)', 
          borderRadius: '8px', 
          padding: '25px', 
          backgroundColor: '#0f172a',
          width: '320px', 
          flexShrink: 0, 
          cursor: 'pointer',
          transition: 'border-color 0.3s ease'
        }}
      >
        <span style={{ 
          color: '#00f2ff', 
          fontSize: '0.7rem', 
          fontWeight: 'bold', 
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          {categorie}
        </span>
        <h3 style={{ 
          margin: '10px 0 0 0', 
          fontSize: '1.3rem', 
          color: 'white',
          fontWeight: '600'
        }}>
          {titre}
        </h3>
        
        {/* Petit indicateur visuel pour montrer que c'est cliquable */}
        <div style={{ 
          textAlign: 'right', 
          fontSize: '0.6rem', 
          color: 'rgba(0, 242, 255, 0.5)', 
          marginTop: '15px',
          letterSpacing: '1px'
        }}>
          VOIR LE PROJET —&gt;
        </div>
      </motion.div>
    </Link>
  );
}

export default ProjetCard;