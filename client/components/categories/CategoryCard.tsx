export default function CategoryCard({ category }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-black-100 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
        <img
          src={category.cover_image}
          alt={category.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            ID: {category.id}
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-800 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
            {category.title}
          </h3>
        </div>

        <div className="mt-4 border-t border-slate-50 pt-3 dark:border-slate-800/60">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Added: {category.created_at}
          </p>
        </div>
      </div>
    </div>
  );
}
