// Élément individuel de la liste - Asma Ait El Mahjoub
import { useState } from 'react';

function TodoItem({ tache, changerEtat, supprimerTache, modifierTache }) {
  const [enEdition, setEnEdition] = useState(false);
  const [nouveauTexte, setNouveauTexte] = useState(tache.texte);

  function sauvegarder() {
    if (nouveauTexte.trim() === '') return;
    modifierTache(tache.id, nouveauTexte);
    setEnEdition(false);
  }

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '8px'
    }}>
      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />
      {enEdition ? (
        <>
          <input
            value={nouveauTexte}
            onChange={(e) => setNouveauTexte(e.target.value)}
            style={{ flex: 1, padding: '4px 8px', borderRadius: '6px', border: '1px solid #ddd' }}
          />
          <button onClick={sauvegarder}>Sauvegarder</button>
          <button onClick={() => setEnEdition(false)}>Annuler</button>
        </>
      ) : (
        <>
          <span style={{
            textDecoration: tache.terminee ? 'line-through' : 'none',
            color: tache.terminee ? '#888' : '#1a1a2e',
            flex: 1,
            fontSize: '15px'
          }}>
            {tache.texte}
          </span>
          <span style={{ fontSize: '12px', color: '#888' }}>{tache.date}</span>
          <button onClick={() => setEnEdition(true)}>Modifier</button>
          <button onClick={() => supprimerTache(tache.id)}>Supprimer</button>
        </>
      )}
    </li>
  );
}

export default TodoItem;