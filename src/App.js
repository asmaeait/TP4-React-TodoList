// Application principale To-Do List - Asma Ait El Mahjoub
import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [taches, setTaches] = useState([]);
  const [filtre, setFiltre] = useState('toutes');

  const ajouterTache = (texte) => {
    const nouvelleTache = {
      id: Date.now(),
      texte,
      terminee: false,
      date: new Date().toLocaleDateString('fr-FR'),
    };
    setTaches([...taches, nouvelleTache]);
  };

  const changerEtat = (id) => {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, terminee: !t.terminee } : t
      )
    );
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter((t) => t.id !== id));
  };

  const tachesFiltrees = taches.filter((t) => {
    if (filtre === 'terminees') return t.terminee;
    if (filtre === 'en-cours') return !t.terminee;
    return true;
  });

  const modifierTache = (id, nouveauTexte) => {
  setTaches(
    taches.map((t) =>
      t.id === id ? { ...t, texte: nouveauTexte } : t
    )
  );
};

  return (
    <div className="app-container">
      <h1 className="titre">Ma To-Do List</h1>
      <div className="card">
        <TodoForm ajouterTache={ajouterTache} />
      </div>
      <div className="card">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem' }}>
          <button onClick={() => setFiltre('toutes')}>
            Toutes ({taches.length})
          </button>
          <button onClick={() => setFiltre('en-cours')}>
            En cours ({taches.filter(t => !t.terminee).length})
          </button>
          <button onClick={() => setFiltre('terminees')}>
            Terminees ({taches.filter(t => t.terminee).length})
          </button>
        </div>
        <TodoList
          taches={tachesFiltrees}
          changerEtat={changerEtat}
          supprimerTache={supprimerTache}
          modifierTache={modifierTache}
        />
      </div>
    </div>
  );
}

export default App;