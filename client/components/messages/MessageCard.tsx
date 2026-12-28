export default function MessageCard({ message }: any) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            ID: {message.id}
          </span>
        </div>

        <p className="text-base font-medium text-slate-800 dark:text-slate-100 break-words">
          {message.message}
        </p>
      </div>

      <div className="mt-5 border-t border-slate-50 pt-3 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-400 space-y-1">
        <div className="flex justify-between">
          <span>Course ID:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {message.user_course_id}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Sender ID:</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {message.sender_user_id}
          </span>
        </div>
        <div className="flex justify-between pt-1 text-[11px] text-slate-400">
          <span>Date:</span>
          <span className="truncate max-w-[180px]">{message.created_at}</span>
        </div>
      </div>
    </div>
  );
}
