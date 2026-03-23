// Liste des tâches - Asma Ait Elmahjoub
import TodoItem from './TodoItem';

function TodoList({ taches, changerEtat, supprimerTache, modifierTache }) {
  if (taches.length === 0) {
    return <p>Aucune tâche pour le moment. Ajoutez-en une !</p>;
  }

  const tachesTerminees = taches.filter((t) => t.terminee).length;

  return (
    <div>
      <p>{tachesTerminees} / {taches.length} tâches terminées</p>
      <ul>
        {taches.map((tache) => (
          <TodoItem
            key={tache.id}
            tache={tache}
            changerEtat={changerEtat}
            supprimerTache={supprimerTache}
            modifierTache={modifierTache}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;