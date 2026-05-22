import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTasks,
  deleteTask,
} from "../features/taskSlice";

import TaskForm from "../features/TaskForm";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
  const dispatch = useDispatch();

  const { tasks } = useSelector((state) => state.tasks);

  const [editTask, setEditTask] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    project: "",
    status: "",
  });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const filteredTasks = tasks.filter((task) => {
    const searchMatch =
      task.title
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      task.project
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      task.assignee
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      task.status
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      task.type
        .toLowerCase()
        .includes(filters.search.toLowerCase());

    const typeMatch =
      filters.type === "" ||
      task.type === filters.type;

    const projectMatch =
      filters.project === "" ||
      task.project === filters.project;

    const statusMatch =
      filters.status === "" ||
      task.status === filters.status;

    return (
      searchMatch &&
      typeMatch &&
      projectMatch &&
      statusMatch
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Task Management Dashboard
        </h1>

        <TaskForm
          editTask={editTask}
          setEditTask={setEditTask}
        />

        {/* Filters */}

        <div className="bg-white p-4 rounded-xl shadow-md mt-6">
          <div className="grid md:grid-cols-4 gap-4">

            <input
              type="text"
              name="search"
              placeholder="Search task..."
              value={filters.search}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            />

            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            >
              <option value="">All Types</option>
              <option value="Bug">Bug</option>
              <option value="Feature">Feature</option>
              <option value="Research">Research</option>
            </select>

            <select
              name="project"
              value={filters.project}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            >
              <option value="">All Projects</option>
              <option value="Mobile App">Mobile App</option>
              <option value="Web App">Web App</option>
            </select>

            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="border p-2 rounded"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">
                In Progress
              </option>
              <option value="Completed">
                Completed
              </option>
            </select>

          </div>
        </div>

        {/* Task Cards */}

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={(id) =>
                dispatch(deleteTask(id))
              }
              onEdit={(task) => setEditTask(task)}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;