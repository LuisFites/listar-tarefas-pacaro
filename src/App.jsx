import React, { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

const STEPS = ["Para fazer", "Em andamento", "Pronto"];

const LABELS = {
  "Para fazer": "A Fazer",
  "Em andamento": "Fazendo",
  "Pronto": "Concluído"
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    description: "",
    step: "Para fazer",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  async function loadTasks() {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      setError("Erro ao carregar tarefas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function createTask(payload) {
    const res = await api.post("/tasks", payload);
    setTasks([...tasks, res.data]);
  }

  async function updateTask(id, payload) {
    const res = await api.put(`/tasks/${id}`, payload);
    setTasks(tasks.map(t => (t.id === id ? res.data : t)));
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter(t => t.id !== id));
  }

  async function changeStep(id, newStep) {
    try {
      const res = await api.patch(`/tasks/${id}/update-step`, {
        step: newStep,
      });
      setTasks(tasks.map(t => (t.id === id ? res.data : t)));
    } catch (err) {
      alert("Erro ao mover tarefa.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      step: form.step,
    };

    if (!payload.title || !payload.description) {
      alert("Título e descrição são obrigatórios!");
      return;
    }

    try {
      if (editingId) {
        await updateTask(editingId, payload);
      } else {
        await createTask(payload);
      }

      setForm({ title: "", description: "", step: "Para fazer" });
      setEditingId(null);
    } catch (err) {
      alert("Erro ao salvar tarefa.");
    }
  }

  function startEdit(task) {
    setEditingId(task.id);
    setForm({
      title: task.title,
      description: task.description,
      step: task.step,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-4">Sistema de Tarefas — Pacaro</h1>

      <div className="bg-white p-4 shadow rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-3">
          {editingId ? "Editar Tarefa" : "Nova Tarefa"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            placeholder="Título"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            className="w-full p-2 border rounded"
            placeholder="Descrição"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />

          <select
            className="w-full p-2 border rounded"
            value={form.step}
            onChange={e => setForm({ ...form, step: e.target.value })}
          >
            {STEPS.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            {editingId ? "Salvar Alterações" : "Criar Tarefa"}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STEPS.map(step => (
          <div key={step} className="bg-white p-4 shadow rounded-lg">
            <h3 className="font-semibold text-lg mb-3">{LABELS[step]}</h3>

            {tasks.filter(t => t.step === step).map(task => (
              <div
                key={task.id}
                className="p-3 border rounded mb-3 bg-gray-50"
              >
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-gray-600">{task.description}</p>

                <div className="flex gap-2 mt-2">

                  {step !== "Para fazer" && (
                    <button
                      onClick={() =>
                        changeStep(
                          task.id,
                          step === "Em andamento"
                            ? "Para fazer"
                            : step === "Pronto"
                              ? "Em andamento"
                              : ""
                        )
                      }
                      className="px-2 py-1 border rounded text-xs"
                    >
                      ◀️
                    </button>
                  )}

                  {step !== "Pronto" && (
                    <button
                      onClick={() =>
                        changeStep(
                          task.id,
                          step === "Para fazer"
                            ? "Em andamento"
                            : "Pronto"
                        )
                      }
                      className="px-2 py-1 border rounded text-xs"
                    >
                      ▶️
                    </button>
                  )}

                  <button
                    onClick={() => startEdit(task)}
                    className="px-2 py-1 border rounded text-xs"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-2 py-1 border rounded text-xs text-red-600"
                  >
                    Excluir
                  </button>

                </div>
              </div>
            ))}

            {tasks.filter(t => t.step === step).length === 0 && (
              <p className="text-sm text-gray-400">Nenhuma tarefa aqui.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
