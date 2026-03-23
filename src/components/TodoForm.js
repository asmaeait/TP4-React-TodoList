// Formulaire d'ajout de tâches - Asma Ait Elmaahjoub
import { useState } from 'react';

function TodoForm({ ajouterTache }) {
  const [texte, setTexte] = useState('');
  const [erreur, setErreur] = useState('');

  const soumettreFormulaire = (e) => {
    e.preventDefault();
    if (texte.trim() === '') {
      setErreur(' Veuillez écrire une tâche !');
      return;
    }
    ajouterTache(texte);
    setTexte('');
    setErreur('');
  };

  return (
    <form onSubmit={soumettreFormulaire}>
      <input
        value={texte}
        onChange={(e) => {
          setTexte(e.target.value);
          setErreur('');
        }}
        placeholder="Ajouter une nouvelle tâche..."
      />
      <button type="submit">Ajouter</button>
      {erreur && <p style={{ color: 'red', fontSize: '13px' }}>{erreur}</p>}
    </form>
  );
}

export default TodoForm;