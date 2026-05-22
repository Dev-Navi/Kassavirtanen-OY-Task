import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  createTask,
  updateTask,
} from "./taskSlice";

import { v4 as uuidv4 } from "uuid";

const initialState = {
  title: "",
  type: "Bug",
  priority: "Medium",
  project: "Web App",
  assignee: "",
  description: "",
  dueDate: "",
  severity: "Medium",
  steps: "",
  status: "Pending",
  subtasks: [],
};

const TaskForm = ({ editTask, setEditTask }) => {
  const dispatch = useDispatch();

  const [task, setTask] = useState(initialState);

  const [subtask, setSubtask] = useState("");

  useEffect(() => {
    if (editTask) {
      setTask(editTask);
    }
  }, [editTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const addSubtask = () => {
    if (!subtask.trim()) return;

    setTask({
      ...task,
      subtasks: [...task.subtasks, subtask],
    });

    setSubtask("");
  };

  const removeSubtask = (index) => {
    setTask({
      ...task,
      subtasks: task.subtasks.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editTask) {
      dispatch(updateTask(task));
      setEditTask(null);
      alert("Task Updated Successfully");
    } else {
      dispatch(
        createTask({
          ...task,
          id: uuidv4(),
        })
      );

      alert("Task Created Successfully");
    }

    setTask(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <input
        type="text"
        name="title"
        value={task.title}
        placeholder="Task Title"
        className="w-full border p-2 rounded"
        onChange={handleChange}
      />

      <div className="grid md:grid-cols-2 gap-4">
        <select
          name="type"
          value={task.type}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Bug</option>
          <option>Feature</option>
          <option>Research</option>
        </select>

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <select
          name="project"
          value={task.project}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Mobile App</option>
          <option>Web App</option>
        </select>

        <input
          type="text"
          name="assignee"
          value={task.assignee}
          placeholder="Assignee"
          className="border p-2 rounded"
          onChange={handleChange}
        />
      </div>

      <textarea
        name="description"
        value={task.description}
        placeholder="Description"
        className="w-full border p-2 rounded"
        onChange={handleChange}
      />

      <input
        type="date"
        name="dueDate"
        value={task.dueDate}
        className="w-full border p-2 rounded"
        onChange={handleChange}
      />

      <div className="grid md:grid-cols-2 gap-4">
        <select
          name="severity"
          value={task.severity}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <textarea
        name="steps"
        value={task.steps}
        placeholder="Steps to Reproduce"
        className="w-full border p-2 rounded"
        onChange={handleChange}
      />

      <div>
        <div className="flex gap-2">
          <input
            value={subtask}
            onChange={(e) => setSubtask(e.target.value)}
            placeholder="Subtask"
            className="border p-2 rounded flex-1"
          />

          <button
            type="button"
            onClick={addSubtask}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <div className="mt-3 space-y-2">
          {task.subtasks.map((item, index) => (
            <div
              key={index}
              className="flex justify-between bg-gray-100 p-2 rounded"
            >
              <span>{item}</span>

              <button
                type="button"
                onClick={() => removeSubtask(index)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className="bg-green-500 text-white px-4 py-2 rounded">
        {editTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;