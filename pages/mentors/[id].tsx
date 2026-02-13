import { GetServerSideProps } from "next";
import Link from "next/link";
import Meta from "@components/Meta";
import { container } from "@server/di/container";

interface MentorPageProps {
  mentor: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    avatar: string | null;
    Courses: { id: number; title: string }[];
  };
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const id = Number(params?.id);

  if (!id || isNaN(id)) {
    return { notFound: true };
  }

  const { UserService } = container.cradle;
  const mentor = await UserService.getMentorWithCourses(id);

  if (!mentor) {
    return {
      notFound: true,
    };
  }

  return { props: { mentor: mentor.toJSON() } };
};

export default function MentorPage({ mentor }: MentorPageProps) {
  return (
    <>
      <Meta
        title={`${mentor.first_name} ${mentor.last_name}`}
        description={`Courses by ${mentor.first_name} ${mentor.last_name}`}
      />

      <section className="bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-900 bg-[length:200%_200%] animate-gradient text-white">
        <div className="container py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center md:justify-start">
            <div className="w-80 h-72 sm:h-[500] mx-auto rounded-xl overflow-hidden shadow-2xl bg-gray-800">
              {mentor.avatar ? (
                <img
                  src={mentor.avatar}
                  alt={`${mentor.first_name} ${mentor.last_name}`}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg">
                  No photo
                </div>
              )}
            </div>
          </div>

          <div className="overflow-hidden">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight flex flex-wrap md:flex-nowrap md:flex-col gap-2 ">
              <span className="truncate">{mentor.first_name}</span>
              <span className="text-indigo-400 truncate">
                {mentor.last_name}
              </span>
            </h1>

            <p className="mt-4 text-lg text-gray-300">Mentor</p>
            <p className="mt-2 group flex items-center gap-2 text-sm text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 fill-current text-gray-400 group-hover:text-indigo-400"
              >
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
              </svg>

              <Link
                href={`mailto:${mentor.email}`}
                className="truncate transition-colors group-hover:text-indigo-400"
              >
                {mentor.email}
              </Link>
            </p>

            <p className="mt-6 max-w-lg text-gray-400">
              Explore courses led by {mentor.first_name}. Learn from real
              experience, structured materials, and practical tasks.
            </p>
          </div>
        </div>
      </section>

      <section className="container py-14">
        <h2 className="text-2xl font-semibold mb-8">Courses by this mentor</h2>

        {mentor.Courses.length === 0 ? (
          <p className="text-gray-500">
            This mentor has no published courses yet.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mentor.Courses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="group rounded-xl border border-gray-200 p-6 transition
                           hover:border-indigo-500 hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold group-hover:text-indigo-600 transition">
                  {course.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  View course details, lessons, and program structure.
                </p>

                <span className="inline-block flex gap-2 items-center mt-4 text-sm font-medium text-indigo-600">
                  <span>Learn more</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 36 24"
                    className="h-4 w-4 fill-current rotate-180 transition-transform duration-200 ease-out
      group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
