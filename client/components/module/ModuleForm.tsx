import { useActions } from "@/client/store/useEntity";

export default function ModuleForm({
  editingModuleId,
  form,
  onFormChange,
  onReset,
}) {
  const { save: saveModule } = useActions("Module");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingModuleId === null) return;

    saveModule({ id: editingModuleId, ...form });
    onReset();
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-4 max-w-md">
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => onFormChange({ ...form, title: e.target.value })}
        required
        className="border p-2 rounded"
      />
      <input
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={(e) => onFormChange({ ...form, description: e.target.value })}
        required
        className="border p-2 rounded"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 "
      >
        Update Module
      </button>
    </form>
  );
}
