import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import { RootState, wrapper } from "@/client/store";
import { useSelector } from "react-redux";
import Link from "next/link";
import ModuleCard from "@/client/components/module/ModuleCard";
import ModuleForm from "@/client/components/module/ModuleForm";
import { useActions } from "@/client/store/useEntity";
import { useState } from "react";

export const getServerSideProps: GetServerSideProps =
  wrapper.getServerSideProps(
    container.cradle.composeServerSideProps(["ModuleController"])
  );

export default function ModulesPage() {
  const { read: readModules } = useActions("Module");
  const modules = useSelector((state: RootState) => state.entities.modules);
	
  const [editingModuleId, setEditingModuleId] = useState<number | null>(null);
  const [form, setForm] = useState({ title: "", description: "" });

  function handleEdit(module: any) {
    setForm({ title: module.title, description: module.description });
    setEditingModuleId(module.id);
  }

  function handleFormReset() {
    setForm({ title: "", description: "" });
    setEditingModuleId(null);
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
          className="h-4 w-4 fill-current transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
        >
          <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
        </svg>
        <span>Go to Dashboard</span>
      </Link>

      <button
        onClick={() => readModules()}
        className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
      >
        Refresh modules
      </button>

      <ModuleForm
        editingModuleId={editingModuleId}
        form={form}
        onFormChange={setForm}
        onReset={handleFormReset}
      />

      <h2 className="text-2xl font-bold mb-4">Modules</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.values(modules).map((m: any) => (
          <ModuleCard key={m.id} module={m} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  );
}
