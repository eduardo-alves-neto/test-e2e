import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Mark from '../components/Mark';
import Button from '../components/Button';
import TextInput from '../components/TextInput';
import { useAuth } from '../auth/AuthContext';
import './Home.css';

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Explorar o Woolly', done: true },
    { id: 2, label: 'Rodar o primeiro teste e2e', done: false },
  ]);

  function handleAddTask(event) {
    event.preventDefault();
    const label = taskInput.trim();
    if (!label) return;
    setTasks((prev) => [...prev, { id: Date.now(), label, done: false }]);
    setTaskInput('');
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const pendingCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="home">
      <nav className="home__nav">
        <div className="home__brand">
          <Mark size={24} />
          <span>Woolly</span>
        </div>
        <div className="home__nav-actions">
          <span className="home__user mono" data-testid="user-email">
            {user?.email}
          </span>
          <Button variant="secondary" onClick={handleLogout} data-testid="logout-button">
            Sair
          </Button>
        </div>
      </nav>

      <main className="home__content">
        <section className="home__hero">
          <Mark size={72} />
          <h1 className="home__title">Você está dentro.</h1>
          <p className="home__subtitle">
            Esta é a tela inicial de exemplo — use-a como ponto de partida para os seus
            testes end-to-end.
          </p>
        </section>

        <section className="home__card" aria-labelledby="tasks-heading">
          <div className="home__card-header">
            <h2 id="tasks-heading" className="home__card-title">
              Suas tarefas
            </h2>
            <span className="home__badge" data-testid="pending-count">
              {pendingCount} pendente{pendingCount === 1 ? '' : 's'}
            </span>
          </div>

          <form className="home__task-form" onSubmit={handleAddTask} data-testid="task-form">
            <TextInput
              id="task-input"
              placeholder="Adicionar uma nova tarefa"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              data-testid="task-input"
              aria-label="Nova tarefa"
            />
            <Button type="submit" variant="primary" data-testid="task-add">
              Adicionar
            </Button>
          </form>

          <ul className="home__task-list" data-testid="task-list">
            {tasks.length === 0 && (
              <li className="home__task-empty">Nenhuma tarefa por aqui ainda.</li>
            )}
            {tasks.map((task) => (
              <li key={task.id} className="home__task" data-testid="task-item">
                <button
                  type="button"
                  className={`home__task-check${task.done ? ' home__task-check--done' : ''}`}
                  onClick={() => toggleTask(task.id)}
                  aria-pressed={task.done}
                  data-testid="task-toggle"
                >
                  {task.done ? '✓' : ''}
                </button>
                <span className={`home__task-label${task.done ? ' home__task-label--done' : ''}`}>
                  {task.label}
                </span>
                <button
                  type="button"
                  className="home__task-remove"
                  onClick={() => removeTask(task.id)}
                  aria-label={`Remover ${task.label}`}
                  data-testid="task-remove"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="home__terminal" aria-label="Exemplo de comando">
          <div className="home__terminal-header">
            <span className="home__dot home__dot--red" />
            <span className="home__dot home__dot--yellow" />
            <span className="home__dot home__dot--green" />
          </div>
          <pre className="home__terminal-body mono">
            <span className="home__terminal-mute"># tudo local, sem backend</span>
            {'\n'}
            <span>$ npm run dev</span>
            {'\n'}
            <span className="home__terminal-mute">➜ pronto para os seus testes e2e</span>
          </pre>
        </section>
      </main>
    </div>
  );
}
