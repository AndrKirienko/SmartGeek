export default function LessonCard ({ lesson }) {
  return(
    <div className="flex flex-col justify-between bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {lesson.cover_image && (
        <img 
          src={lesson.cover_image} 
          alt={`Lesson cover image: ${lesson.title}`}
          className="w-full h-48 object-cover" 
        />
      )}

      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              Lesson {lesson.lesson_order}
            </span>
            <span className="text-xs text-gray-400 font-mono">ID: {lesson.id}</span>
          </div>

          <h3 className="text-lg font-bold text-gray-800 line-clamp-2 mb-2" title={lesson.title}>
            {lesson.title}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-3 mb-4">
            {lesson.description}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-400">
          <span>Added:</span>
          <time dateTime={lesson.created_at} className="font-medium text-gray-500">
            {lesson.created_at}
          </time>
        </div>
      </div>
    </div>
  );
};