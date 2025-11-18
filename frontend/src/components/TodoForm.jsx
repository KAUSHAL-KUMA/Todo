import { useState } from 'react';

const initialState = {
  title: '',
  description: '',
};

const TodoForm = ({ onSubmit, submitting = false }) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title.trim()) {
      return;
    }

    onSubmit?.(formData, () => setFormData(initialState));
  };

  return (
    <form className="panel form todo-form" onSubmit={handleSubmit}>
      <h3>Add a task</h3>
      <label className="form-field">
        <span>Title</span>
        <input
          type="text"
          name="title"
          placeholder="e.g. Finish wireframes"
          value={formData.title}
          onChange={handleChange}
          maxLength={120}
          required
        />
      </label>

      <label className="form-field">
        <span>Description</span>
        <textarea
          name="description"
          placeholder="Optional details"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          maxLength={1024}
        />
      </label>

      <button type="submit" className="primary" disabled={submitting}>
        {submitting ? 'Saving...' : 'Add task'}
      </button>
    </form>
  );
};

export default TodoForm;

