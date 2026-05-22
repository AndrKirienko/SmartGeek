export default function ModuleCard({ module, onEdit }) {
  return (
    <div className="group flex flex-col overflow-hidden border border-gray-200 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
      <div className="relative w-full h-48 overflow-hidden bg-gray-100 border-b border-gray-100">
        <img
          src={module.cover_image}
          alt={module.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[11px] font-bold tracking-wide uppercase text-indigo-600 px-2.5 py-1 rounded-lg shadow-sm">
          Module {module.id}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h4 className="font-bold text-gray-950 text-lg leading-snug line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {module.title}
          </h4>
          <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
            {module.description}
          </p>
        </div>
      </div>
      {onEdit && (
        <button
          onClick={() => onEdit(module)}
          className="w-full py-2 px-4 bg-yellow-400 text-white font-semibold rounded-lg hover:bg-yellow-500 transition-colors shadow-sm"
        >
          Edit
        </button>
      )}
    </div>
  );
}
