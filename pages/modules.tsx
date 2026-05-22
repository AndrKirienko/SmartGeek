import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import { RootState, wrapper } from "@/client/store";
import { useSelector } from "react-redux";
import Link from "next/link";
import ModuleCard from "@/client/components/ModuleCard";
import { useActions } from "@/client/store/useEntity";
import { useState } from "react";

export const getServerSideProps: GetServerSideProps =
  wrapper.getServerSideProps(
    container.cradle.composeServerSideProps(["ModuleController"])
  );

export default function ModulesPage() {
  const { read: readModules, save: saveModules } = useActions("Module");
  const modules = useSelector((state: RootState) => state.entities.modules);

  function refreshModules() {
    readModules();
  }

  const [editingModule, setEditingModule] = useState<number | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingModule === null) return;
    saveModules({ id: editingModule, ...form });
    setForm({ title: "", description: "" });
    setEditingModule(null);
  }

  function handleEdit(module: any) {
    setForm({
      title: module.title,
      description: module.description,
    });
    setEditingModule(module.id);
  }

  return (
    <div className="container p-4">
      <Link
        href="/"
        className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 24"
          className="h-4 w-4 fill-current transition-transform duration-200  group-hover:-translate-x-1"
          aria-hidden="true"
        >
          <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
        </svg>

        <span>Go to Dashboard</span>
      </Link>
      <button
        onClick={refreshModules}
        className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
      >
        Refresh modules
      </button>
      <form
        onSubmit={handleSubmit}
        className="mb-8 flex flex-col gap-4 max-w-md"
      >
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Update Module
        </button>
      </form>

      <h2 className="text-2xl font-bold mb-4">Modules</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.values(modules).map((m: any) => (
          <ModuleCard key={m.id} module={m} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  );
}
