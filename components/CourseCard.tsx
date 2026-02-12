import Link from "next/link";

interface Course {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  status: string;
  modulesCount: number;
  lessonsCount: number;
  Category: {
    title: string;
  };
  User: {
    id: number;
    first_name: string;
    last_name: string;
  };
}

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div
      key={course.id}
      className="overflow-hidden border rounded-xl bg-white shadow-sm flex flex-col justify-between gap-3 hover:shadow-md transition-shadow cursor-pointer"
    >
      <Link
        href={`courses/${course.id}`}
        title="View course details"
        className="flex flex-col gap-4 p-4 relative group"
      >
        <img
          src={course.cover_image}
          alt={course.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-transform duration-300 group-hover:scale-110" />

        <div className="relative z-2 flex flex-col gap-2 text-white">
          <span className="font-bold text-xl leading-tight">
            {course.title}
          </span>
          <span
            className={`text-xs font-medium uppercase px-2 py-1 rounded-full w-fit mt-1 ${
              course.status === "published"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {course.status}
          </span>
          <p className="text-gray-200 text-sm line-clamp-5 opacity-90">
            {course.description}
          </p>
        </div>
      </Link>

      <div className="py-4 text-xs text-gray-600 space-y-2 divide-y divide-gray-200 [&>*+*]:pt-2">
        <div className="px-4 flex justify-between items-center">
          <span>Category:</span>
          <span>{course.Category.title}</span>
        </div>
        <div className="px-4 flex justify-between items-center">
          <span>Modules:</span>
          <span>{course.modulesCount}</span>
        </div>
        <div className="px-4 flex justify-between items-center">
          <span>Lessons:</span>
          <span>{course.lessonsCount}</span>
        </div>
        <div className="px-4 flex justify-between items-center">
          <span>Mentor:</span>

          <Link
            href={`/mentors/${course.User.id}`}
            title={`View ${course.User.first_name} ${course.User.last_name}'s profile`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 hover:underline font-medium transition"
          >
            {course.User.first_name} {course.User.last_name}
          </Link>
        </div>
      </div>
    </div>
  );
}
