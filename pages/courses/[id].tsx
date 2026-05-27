import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import Link from "next/link";
import ModuleAccordion from "@/client/components/ModuleAccordion";
import Meta from "@/client/components/Meta";
import { RootState, wrapper } from "@/client/store";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

export const getServerSideProps: GetServerSideProps =
	wrapper.getServerSideProps(
		container.cradle.composeServerSideProps(["CourseController"])
	);

export default function CoursePage() {
	const router = useRouter();
	const { id } = router.query;

	const data = useSelector((state: RootState) => state.entities.courses[id as string]);

	const category = useSelector((state: RootState) => state.entities.categories[data?.Category]);
	const mentor = useSelector((state: RootState) => state.entities.users[data?.User]);
	const modules = useSelector((state: RootState) =>
		(data?.Modules || []).map((moduleId: any) => state.entities.modules[moduleId]).filter(Boolean)
	);
	const lessons = useSelector((state: RootState) => state.entities.lessons || {});

	if (!data) {
		return null;
	}

  return (
    <>
      <Meta title={`${data.title}`} description={`${data.description}`} />

      <div className="container space-y-10 py-10">
        <div className="relative h-[500] rounded-xl overflow-hidden ">
          <img
            src={data.cover_image}
            alt={data.title}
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
              <h2 className="text-3xl font-bold">Course: {data.title}</h2>
              <p className="text-base text-white line-clamp-[11]">
                {data.description}
              </p>

              <div className="text-sm text-gray-300 space-y-1">
                {category && (
                  <div className="flex gap-2">
                    <span className="text-white">Category:</span>
                    {category.title}
                  </div>
                )}

                {mentor && (
                  <div className="flex gap-2">
                    <span className="text-white">Mentor:</span>
                    <Link
                      href={`/mentors/${mentor.id}`}
                      title={`View ${mentor.first_name} ${mentor.last_name}'s profile`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 font-black hover:underline"
                    >
                      {mentor.first_name} {mentor.last_name}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

				<div className="border rounded-xl overflow-hidden divide-y divide-gray-200 bg-white shadow-sm">
          {modules.map((module: any) => {
            const moduleLessons = (module.Lessons || [])
              .map((lessonId: any) => lessons[lessonId])
              .filter(Boolean);

            return (
              <ModuleAccordion 
                key={module.id} 
                module={module} 
                lessons={moduleLessons} 
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
