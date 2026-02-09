import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps = async () => {
  const { CategoryService } = container.cradle;

  return {
    props: {
      categories: await CategoryService.getAll(),
    },
  };
};

export default function CategoriesPage({ categories }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Categories</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {categories.map((c: any) => (
          <div
            key={c.id}
            className="p-2 border rounded mb-2 flex items-center gap-2"
          >
            <img
              src={c.cover_image}
              alt={c.cover_image}
              className="h-12 w-12 rounded-full object-cover"
            />
            <span>
              {c.id}. {c.title}
            </span>
            <p>{c.created_at}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
