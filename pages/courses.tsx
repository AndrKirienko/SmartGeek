import { GetServerSideProps } from "next";
import Head from "next/head";
import { CourseService } from "../server/services/course.servise";
import Meta from "../components/Meta";
import Link from "next/link";
import CourseCard from "../components/CourseCard";

export const getServerSideProps: GetServerSideProps = async () => {
  const courses = await CourseService.getAll();
  return { props: { courses } };
};

export default function CoursesPage({ courses }: any) {
  return (
    <>
      <Meta
        title="Courses"
        description="Explore the catalog of educational programs on SmartGeek. Learn under the guidance of experienced mentors and gain relevant knowledge in a convenient format."
      />
      <div className="container">
        <h2 className="text-2xl font-bold mb-4">Courses</h2>
        <p className="w-full md:w-1/2 mt-4">
          Explore the catalog of educational programs on SmartGeek. Learn under
          the guidance of experienced mentors and gain relevant knowledge in a
          convenient format.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {courses.map((c: any) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </>
  );
}
