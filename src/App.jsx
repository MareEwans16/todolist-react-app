import React, { useState, useEffect } from 'react';
import './App.css';

// Модальное окно авторизации
const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username);
      onClose();
      setUsername('');
      setPassword('');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{isRegister ? 'Регистрация' : 'Войти'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">{isRegister ? 'Зарегистрироваться' : 'Войти'}</button>
        </form>
        <div className="divider">или</div>
        <button className="switch-btn" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Уже есть аккаунт? Войти' : 'Зарегистрироваться'}
        </button>
      </div>
    </div>
  );
};

// Компонент задачи
const TaskItem = ({ task, onToggle }) => (
  <div className={`task-card ${task.completed ? 'completed' : ''}`}>
    <div className="task-info">
      <strong>{task.name}</strong>
      <p>{task.description}</p>
      <small>{task.when}</small>
    </div>
    <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
  </div>
);

// Главная страница с задачами
const TasksPage = ({ tasks, onAddTask, onToggleComplete, username, onOpenAuth, onLogout }) => {
  const [showForm, setShowForm] = useState(false);
  const [activeFilter, setActiveFilter] = useState('все');
  const [newTask, setNewTask] = useState({
    name: '',
    description: '',
    when: '',
    completed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.name.trim()) return;
    onAddTask(newTask);
    setNewTask({ name: '', description: '', when: '', completed: false });
    setShowForm(false);
  };

  const getFilteredTasks = () => {
    if (activeFilter === 'сегодня') {
      return tasks.filter((t) => t.when === 'сегодня');
    }
    if (activeFilter === 'завершено') {
      return tasks.filter((t) => t.completed);
    }
    return tasks;
  };

  return (
    <div className="page">
      <div className="header">
        <div className="profile-section">
          <button 
            className="profile-btn" 
            onClick={username ? null : onOpenAuth}
            style={{ cursor: username ? 'default' : 'pointer' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor"/>
            </svg>
            {username || 'профиль'}
          </button>
          
          {username && (
            <button className="logout-btn-header" onClick={onLogout}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 20V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"></path>
                <path d="M12 11h.01"></path>
                <path d="M9 20h6"></path>
              </svg>
              Выйти
            </button>
          )}
        </div>
        <h2>TO-DO LIST</h2>
      </div>

      <div className="task-nav">
        <button
          className={`nav-btn ${activeFilter === 'все' ? 'active' : ''}`}
          onClick={() => setActiveFilter('все')}
        >
          все
        </button>
        <button
          className={`nav-btn ${activeFilter === 'сегодня' ? 'active' : ''}`}
          onClick={() => setActiveFilter('сегодня')}
        >
          сегодня
        </button>
        <button
          className={`nav-btn ${activeFilter === 'завершено' ? 'active' : ''}`}
          onClick={() => setActiveFilter('завершено')}
        >
          завершено
        </button>
      </div>

      {showForm ? (
        <form className="task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name:"
            value={newTask.name}
            onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description:"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
          <input
            type="text"
            placeholder="When:"
            value={newTask.when}
            onChange={(e) => setNewTask({ ...newTask, when: e.target.value })}
          />
          <label className="radio-group">
            <span>Completed:</span>
            <label>
              <input
                type="radio"
                name="completed"
                checked={!newTask.completed}
                onChange={() => setNewTask({ ...newTask, completed: false })}
              /> no
            </label>
            <label>
              <input
                type="radio"
                name="completed"
                checked={newTask.completed}
                onChange={() => setNewTask({ ...newTask, completed: true })}
              /> yes
            </label>
          </label>
          <div className="form-buttons">
            <button type="submit">Создать</button>
            <button type="button" onClick={() => setShowForm(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <button className="add-btn" onClick={() => setShowForm(true)}>+ Добавить задачу</button>
      )}

      <div className="tasks-list">
        {getFilteredTasks().length === 0 ? (
          <p className="empty-state">Нет задач</p>
        ) : (
          getFilteredTasks().map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggleComplete} />
          ))
        )}
      </div>
    </div>
  );
};

// Главный компонент
const App = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [username, setUsername] = useState(null);
  const [tasks, setTasks] = useState([]);

  // Загрузка данных из localStorage при запуске
  useEffect(() => {
    // Загружаем имя пользователя
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      setUsername(savedUsername);
    }

    // Загружаем задачи
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Сохраняем задачи при каждом их изменении
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  // Сохраняем имя пользователя при его изменении
  useEffect(() => {
    if (username) {
      localStorage.setItem('username', username);
    } else {
      localStorage.removeItem('username');
    }
  }, [username]);

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now() };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const handleLogin = (name) => {
    setUsername(name);
  };

  const handleLogout = () => {
    setUsername(null);
    localStorage.removeItem('username');
  }

  return (
    <>
      <TasksPage
        tasks={tasks}
        onAddTask={addTask}
        onToggleComplete={toggleComplete}
        username={username}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </>
  );
};

export default App;