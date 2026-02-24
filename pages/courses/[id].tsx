import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import Link from "next/link";
import ModuleAccordion from "@components/ModuleAccordion";
import Meta from "@components/Meta";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps([
    "CourseController",
    "UserController",
    "ModuleController",
  ]);
  // props: {
  //   'courseC': {
  //     data: {},
  //     message: '',
  //     code
  //   }, 
  //   'userC': {
  //     data: {},
  //     message: '',
  //     code
  //   }, 
  // }

export default function CoursePage({
  CourseController: course,
  UserController: users,
  ModuleController: modules,
}: any) {
  // console.log("Course page: CourseController", course);
  // console.log("Course page: UserController", users);
  // console.log("Course page: ModuleController", modules);
  return (
    <>
      <Meta
        title={`${course.data.title}`}
        description={`${course.data.description}`}
      />

      <div className="container space-y-10">
        <div className="relative h-[500] rounded-xl overflow-hidden ">
          <img
            src={course.data.cover_image}
            alt={course.data.title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          <div className="absolute bottom-0 left-0 h-full right-0 p-4 text-white flex flex-col justify-between">
            <div>
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 36 24"
                  className="h-4 w-4 fill-current transition-transform duration-200  group-hover:-translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
                </svg>

                <span>Back to courses</span>
              </Link>
            </div>
            <Link
              href="/"
              className="self-center rounded-lg bg-indigo-600 px-6 py-4 text-xl text-center uppercase font-medium text-white transition hover:bg-indigo-700"
            >
              Register for the course
            </Link>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">
                Course: {course.data.title}
              </h2>
              <p className="text-base text-white line-clamp-[11]">
                {course.data.description}
              </p>

              <div className="text-sm text-gray-300 space-y-1">
                <div className="flex gap-2">
                  <span className="text-white">Category:</span>
                  {course.data.Category.title}
                </div>

                <div className="flex gap-2">
                  <span className="text-white">Mentor:</span>
                  <Link
                    href={`/mentors/${course.data.User.id}`}
                    title={`View ${course.data.User.first_name} ${course.data.User.last_name}'s profile`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 font-black hover:underline"
                  >
                    {course.data.User.first_name} {course.data.User.last_name}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded-xl overflow-hidden divide-y divide-gray-200 bg-white">
          {course.data.Modules.map((module: any) => (
            <ModuleAccordion key={module.id} module={module} />
          ))}
        </div>
      </div>
    </>
  );
}
