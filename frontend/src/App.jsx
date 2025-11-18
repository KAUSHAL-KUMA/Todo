import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import AuthForm from './components/AuthForm.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import apiClient from './services/apiClient.js';
import './App.css';

const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong';

function App() {
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);

  const [loadingUser, setLoadingUser] = useState(true);
  const [todosLoading, setTodosLoading] = useState(false);

  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [todoSubmitting, setTodoSubmitting] = useState(false);

  const [authError, setAuthError] = useState('');
  const [todoError, setTodoError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoadingUser(true);
      const { data } = await apiClient.get('/user/me');
      setUser(data.user);
      await fetchTodos();
    } catch {
      setUser(null);
      setTodos([]);
    } finally {
      setLoadingUser(false);
    }
  };

  const fetchTodos = async () => {
    try {
      setTodosLoading(true);
      setTodoError('');
      const { data } = await apiClient.get('/todo/fetch');
      setTodos(data.todos || []);
    } catch (error) {
      if (error?.response?.status !== 401) {
        setTodoError(getErrorMessage(error));
      }
    } finally {
      setTodosLoading(false);
    }
  };

  const loginAndHydrate = async ({ email, password }) => {
    await apiClient.post('/user/login', { email, password });
    await fetchProfile();
  };

  const handleLogin = async (payload, reset) => {
    try {
      setAuthSubmitting(true);
      setAuthError('');
      await loginAndHydrate(payload);
      reset?.();
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleRegister = async (payload, reset) => {
    try {
      setAuthSubmitting(true);
      setAuthError('');
      await apiClient.post('/user/register', payload);
      await loginAndHydrate(payload);
      reset?.();
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiClient.post('/user/logout');
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      setUser(null);
      setTodos([]);
    }
  };

  const handleCreateTodo = async (payload, reset) => {
    try {
      setTodoSubmitting(true);
      setTodoError('');
      const { data } = await apiClient.post('/todo/create', payload);
      setTodos((prev) => [data.todo, ...prev]);
      reset?.();
    } catch (error) {
      setTodoError(getErrorMessage(error));
    } finally {
      setTodoSubmitting(false);
    }
  };

  const handleToggleTodo = async (todo) => {
    try {
      const { data } = await apiClient.put(`/todo/update/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) =>
        prev.map((item) => (item._id === todo._id ? data.todo : item)),
      );
    } catch (error) {
      setTodoError(getErrorMessage(error));
    }
  };

  const handleDeleteTodo = async (todo) => {
    try {
      await apiClient.delete(`/todo/delete/${todo._id}`);
      setTodos((prev) => prev.filter((item) => item._id !== todo._id));
    } catch (error) {
      setTodoError(getErrorMessage(error));
    }
  };

  const renderContent = () => {
    if (!user) {
      return (
        <AuthForm
          mode={authMode}
          onSubmit={authMode === 'login' ? handleLogin : handleRegister}
          onModeToggle={() =>
            setAuthMode((prev) => (prev === 'login' ? 'register' : 'login'))
          }
          submitting={authSubmitting}
          error={authError}
        />
      );
    }

    return (
      <>
        <TodoForm onSubmit={handleCreateTodo} submitting={todoSubmitting} />
        {todoError && <p className="form-error">{todoError}</p>}
        <TodoList
          todos={todos}
          loading={todosLoading && !todos.length}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </>
    );
  };

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={handleLogout} loading={loadingUser} />
      <main>{renderContent()}</main>
    </div>
  );
}

export default App;
