import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import { RootState, wrapper } from "@/client/store";
import { useSelector } from "react-redux";
import LessonCard from "@/client/components/lesson/LessonCard";
import Link from "next/link";

export const getServerSideProps: GetServerSideProps =
	wrapper.getServerSideProps(
		container.cradle.composeServerSideProps(["LessonController"])
	);
export default function LessonsPage() {
	const data = useSelector((state: RootState) => state.entities.lessons)

  return (
    <div className="container p-4">
      <h2 className="text-2xl font-bold mb-4">Lessons</h2>
      <Link
        href="/"
        className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 24"
          className="h-4 w-4 fill-current transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
        >
          <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
        </svg>
        <span>Go to Dashboard</span>
      </Link>
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
 				 {Object.values(data).map((lesson: any) => (
   				<LessonCard key={lesson.id} lesson={lesson} />
  				))}
			</div>
    </div>
  );
}
