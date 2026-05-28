import { GetServerSideProps } from "next";
import { container } from "@server/di/container";
import { RootState, wrapper } from "@/client/store";
import { useSelector } from "react-redux";
import Link from "next/link";
import CategoryCard from "@/client/components/categories/CategoryCard";

export const getServerSideProps: GetServerSideProps =
  wrapper.getServerSideProps(
    container.cradle.composeServerSideProps(["CategoryController"])
  );

export default function CategoriesPage() {
  const data = useSelector((state: RootState) => state.entities.categories);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Categories
        </h2>

        <Link
          href="/"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-indigo-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:hover:shadow-none"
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
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Object.values(data).map((category: any) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
