import { useState } from "react";

const INITIAL_FORM_DATA = {
  title: "",
  priority: "medium",
  estimatedHours: 1,
};

const VALID_PRIORITIES = ["low", "medium", "high"];

export function TaskForm({ onAddTask }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const trimmedTitle = formData.title.trim();
    const hours = Number(formData.estimatedHours);

    if (!trimmedTitle) {
      newErrors.title = "Task title is required.";
    } else if (trimmedTitle.length < 3) {
      newErrors.title = "Title is Required.";
    }

    if (!Number.isFinite(hours) || hours <= 0) {
      newErrors.estimatedHours = "Estimated hours must be greater than 0.";
    }

    if (!VALID_PRIORITIES.includes(formData.priority)) {
      newErrors.priority = "Priority must be low, medium, or high.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; 
    }

    onAddTask({
      title: formData.title.trim(),
      priority: formData.priority,
      estimatedHours: Number(formData.estimatedHours),
    });
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-neutral-800 bg-neutral-950 p-5"
    >
      <h2 className="mb-4 text-base font-semibold text-white">Add New Task</h2>

      <div className="grid gap-4 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <label
            htmlFor="title"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Add Task Title"
            className="w-full rounded-lg border bg-neutral-900 px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none transition focus:border-neutral-500"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-400">{errors.title}</p>
          )}
        </div>

        <div className="sm:col-span-3">
          <label
            htmlFor="priority"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full rounded-lg border bg-neutral-900 px-3 py-2 text-sm text-white outline-none transition focus:border-neutral-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {errors.priority && (
            <p className="mt-1 text-xs text-red-400">{errors.priority}</p>
          )}
        </div>

        <div className="sm:col-span-3">
          <label
            htmlFor="estimatedHours"
            className="mb-1.5 block text-xs font-medium text-neutral-300"
          >
            Estimated Hours
          </label>
          <input
            id="estimatedHours"
            name="estimatedHours"
            type="number"
            min="0.5"
            step="0.5"
            value={formData.estimatedHours}
            onChange={handleChange}
            className="w-full rounded-lg border bg-neutral-900 px-3 py-2 text-sm text-white outline-none transition focus:border-neutral-500"
          />
          {errors.estimatedHours && (
            <p className="mt-1 text-xs text-red-400">{errors.estimatedHours}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
