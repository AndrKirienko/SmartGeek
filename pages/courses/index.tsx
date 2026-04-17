import { useState, useMemo, useEffect } from "react";
import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import Meta from "@/client/components/Meta";
import CourseCard from "@/client/components/CourseCard";
import CategoryCard from "@/client/components/CategoryCard";
import { useAppDispatch, useAppSelector } from "@/client/store/reduxHooks";
import {
  selectCoursesList,
  selectCoursesLoading,
} from "@/client/store/entities/courses";
import { selectCategoriesList } from "@/client/store/entities/categories";
import { useContainer } from "@/client/di/ClientContainer";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps([
    "CourseController",
    "CategoryController",
  ]);

export default function CoursesPage({
  CourseController: coursesData,
  CategoryController: categoriesData,
}) {
  const dispatch = useAppDispatch();

  const { Course, Category } = useContainer().cradle;

  const courses = useAppSelector(selectCoursesList);
  const coursesLoading = useAppSelector(selectCoursesLoading);

  const categories = useAppSelector(selectCategoriesList);

  useEffect(() => {
    dispatch((Course.read as any).request(coursesData));
    dispatch((Category.read as any).request(categoriesData));
  }, []);

  // const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  // const [coursesState, setCoursesState] = useState(data);

  // const categories = useMemo(() => {
  //   const unique = new Map(
  //     coursesState
  //       .filter((c) => c.Category)
  //       .map((c) => [c.Category.id, c.Category])
  //   );

  //   return [...unique.values()];
  // }, [coursesState]);

  async function refreshCourses() {
    dispatch((Course.read as any).request());
  }

  // const toggleCategory = (id: number) => {
  //   setSelectedCategoryIds((prev) =>
  //     prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id]
  //   );
  // };

  // const resetFilters = () => setSelectedCategoryIds([]);
  // const filteredCourses = useMemo(() => {
  //   if (selectedCategoryIds.length === 0) return coursesState;

  //   return coursesState.filter((course: any) =>
  //     selectedCategoryIds.includes(course.category_id)
  //   );
  // }, [selectedCategoryIds, coursesState]);

  return (
    <>
      <Meta title="Courses" description="..." />
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-between">
          <h2 className="text-3xl font-bold">Courses</h2>
          <button
            onClick={refreshCourses}
            disabled={coursesLoading}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
          >
            {coursesLoading ? "Refreshing..." : "Refresh courses"}
          </button>
        </div>

        <section className="mb-12">
          <p className="text-xl font-bold text-gray-900 mt-10 mb-6">
            Popular Categories
          </p>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
            {/* <div onClick={resetFilters}>
              <CategoryCard
                category={{ id: 0, title: "All Courses", cover_image: null }}
                isActive={selectedCategoryIds.length === 0}
              />
            </div> */}

            {categories &&
              categories.map((cat: any) => (
                <div
                  key={cat.id}
                  // onClick={() => toggleCategory(cat.id)}
                >
                  <CategoryCard
                    category={cat}
                    //  isActive={selectedCategoryIds.includes(cat.id)}
                    isActive={false}
                  />
                </div>
              ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium">
              Found {courses.length} courses
            </h3>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {courses.map((c: any) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>

          {/* {courses.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No courses found in selected categories.
            </div>
          )} */}
        </section>
      </div>
    </>
  );
}
