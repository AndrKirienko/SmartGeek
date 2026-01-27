import { GetServerSideProps } from "next";
import { CourseService } from "../server/services/course.servise";

export const getServerSideProps: GetServerSideProps = async () => {
  const courses = await CourseService.getAll();
  return { props: { courses } };
};

export default function CoursesPage({ courses }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Courses</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {courses.map((c: any) => (
          <div
            key={c.id}
            className="p-2 border rounded mb-2 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <img
                src={c.cover_image}
                alt={c.cover_image}
                className="h-12 w-12 rounded-full object-cover"
              />
              <span>
                {c.id}. {c.title}
              </span>
              <span className="font-semibold">Status: {c.status}</span>
            </div>
            <p>{c.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
