import { useState, useMemo } from "react";
import { GetServerSideProps, GetServerSidePropsResult } from "next";
import { container } from "@server/di/container";
import Meta from "@components/Meta";
import CourseCard from "@components/CourseCard";
import CategoryCard from "@components/CategoryCard";
import { CoursesAPI } from "@utils/api/courses.api";

// async function fetchSSRProps(
//   context: GetServerSidePropsContext,
//   handlers: Record<string, ReturnType<BaseController["SSRHandler"]>>
// ) {
//   const entries = await Promise.all(
//     Object.entries(handlers).map(async ([key, handler]) => {
//       const res = await handler(context);
//       if ("notFound" in res) return { key, notFound: true };
//       return { key, data: res.props.data };
//     })
//   );

//   const notFound = entries.find((e) => "notFound" in e);
//   if (notFound) return { notFound: true };

//   return {
//     props: Object.fromEntries(entries.map((e) => [e.key, e.data])),
//   };
// }

// export const getServerSideProps: GetServerSideProps = async (context) =>
//   fetchSSRProps(context, {
//     courses: container.cradle.CourseController.SSRHandler("/courses"),
//     category: container.cradle.CategoryController.SSRHandler("/categories"),
//   });

function hasProps<T>(
  result: GetServerSidePropsResult<T>
): result is { props: T } {
  return "props" in result;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const courseResult = await container.cradle.CourseController.SSRHandler()(
    context
  );
  const categoryResult = await container.cradle.CategoryController.SSRHandler()(
    context
  );

  if (!hasProps(courseResult) || !hasProps(categoryResult)) {
    return { notFound: true };
  }

  return {
    props: {
      courses: courseResult.props.data,
      category: categoryResult.props.data,
    },
  };
};

export default function CoursesPage({
  courses,
  category,
}: {
  courses: any[];
  category: any[];
}) {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  const [coursesState, setCoursesState] = useState(courses);
  const [loading, setLoading] = useState(false);

  async function refreshCourses() {
    setLoading(true);

    const { data, error } = await CoursesAPI.readAll();

    if (error) {
      alert("Failed to refresh courses");
    } else {
      setCoursesState(data as any[]);
    }

    setLoading(false);
  }

  const toggleCategory = (id: number) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id]
    );
  };

  const resetFilters = () => setSelectedCategoryIds([]);
  const filteredCourses = useMemo(() => {
    if (selectedCategoryIds.length === 0) return coursesState;

    return coursesState.filter((course: any) =>
      selectedCategoryIds.includes(course.category_id)
    );
  }, [selectedCategoryIds, coursesState]);

  return (
    <>
      <Meta title="Courses" description="..." />
      <div className="container mx-auto px-4">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">Courses</h1>
          <button
            onClick={refreshCourses}
            disabled={loading}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh courses"}
          </button>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mt-10 mb-6">
            Popular Categories
          </h2>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
            <div onClick={resetFilters}>
              <CategoryCard
                category={{ id: 0, title: "All Courses", cover_image: null }}
                isActive={selectedCategoryIds.length === 0}
              />
            </div>

            {category &&
              category.map((cat: any) => (
                <div key={cat.id} onClick={() => toggleCategory(cat.id)}>
                  <CategoryCard
                    category={cat}
                    isActive={selectedCategoryIds.includes(cat.id)}
                  />
                </div>
              ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium">
              Found {filteredCourses.length} courses
            </h3>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {filteredCourses.map((c: any) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No courses found in selected categories.
            </div>
          )}
        </section>
      </div>
    </>
  );
}
