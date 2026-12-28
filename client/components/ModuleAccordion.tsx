import { useState } from "react";

export default function ModuleAccordion({ module, lessons }: any) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden">
      <div
        className="p-4 cursor-pointer flex justify-between items-center"
        onClick={() => setOpen(!open)}
      >
        <div className="flex gap-3 items-start">
          <div className="h-16 w-32 overflow-hidden rounded-lg flex-shrink-0">
            <img
              src={module.cover_image}
              alt="Image not found"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">{module.title}</h3>
            <p className="text-sm text-gray-500">{module.description}</p>
          </div>
        </div>
        <span className="inline-flex">
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-9 w-9 fill-current text-indigo-500"
              aria-hidden="true"
            >
              <path d="M14.83 30.83 24 21.66l9.17 9.17L36 28 24 16 12 28l2.83 2.83Z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="h-9 w-9 fill-current text-indigo-500"
              aria-hidden="true"
            >
              <path d="M14.83 16.42 24 25.59l9.17-9.17L36 19.25l-12 12-12-12 2.83-2.83Z" />
            </svg>
          )}
        </span>
      </div>

      {open && (
        <div className="bg-gray-50  ">
          <div className="divide-y divide-gray-200">
            {lessons.map((lesson: any) => (
              <div
                key={lesson.id}
                className="flex items-start p-4 pl-9 sm:pl-24 gap-4"
              >
                <div className="h-16 w-32 overflow-hidden rounded-lg flex-shrink-0">
                  <img
                    src={lesson.cover_image}
                    alt="Image not found"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <div className="font-medium">{lesson.title}</div>
                  <div className="text-sm text-gray-500">
                    {lesson.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
