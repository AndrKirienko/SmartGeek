import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps = async () => {
  const { ModuleService } = container.cradle;

  return {
    props: {
      modules: await ModuleService.getAll(),
    },
  };
};

export default function ModulesPage({ modules }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Modules</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {modules.map((m: any) => (
          <div
            key={m.id}
            className="p-2 flex flex-col gap-2 border rounded mb-2"
          >
            <div className="flex items-center gap-2">
              <img
                src={m.cover_image}
                alt={m.cover_image}
                className="h-12 w-12 rounded-full object-cover"
              />
              <p>
                {m.id}. {m.title}
              </p>
            </div>
            <p>{m.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
