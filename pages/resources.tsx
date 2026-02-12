import { useState } from "react";
import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

type Resource = {
  id: number;
  lesson_id: number;
  link: string;
  resource_type: "video" | "doc" | "text";
  created_at: string;
  updated_at: string;
};

export const getServerSideProps: GetServerSideProps = async () => {
  const { ResourceService } = container.cradle;

  return {
    props: {
      resources: await ResourceService.getAll(),
    },
  };
};

function ResourceIcon({ type }: { type: Resource["resource_type"] }) {
  if (type === "video") return <span className="text-blue-500">🎬</span>;
  if (type === "doc") return <span className="text-green-500">📄</span>;
  return <span className="text-yellow-500">📝</span>;
}

export default function ResourcesPage({
  resources,
}: {
  resources: Resource[];
}) {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Resources</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>

      <div className="grid grid-cols-1 gap-4 mt-4">
        {resources.map((r) => (
          <div key={r.id} className="border rounded p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ResourceIcon type={r.resource_type} />
                <div>
                  <div className="font-semibold">
                    #{r.id} — Lesson {r.lesson_id}
                  </div>
                  <div className="text-sm text-gray-500">
                    {r.resource_type.toUpperCase()}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveId(activeId === r.id ? null : r.id)}
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                {activeId === r.id ? "Hide" : "Show"}
              </button>
            </div>

            {activeId === r.id && (
              <div className="mt-4 max-w-2xl">
                {r.resource_type === "video" && (
                  <div className="aspect-video w-full h-auto">
                    <iframe
                      src={r.link}
                      className="w-full h-full"
                      title={`video-${r.id}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                {r.resource_type === "doc" && (
                  <div className="flex flex-col gap-2">
                    <div className="text-sm text-gray-600">Document link:</div>
                    <a
                      href={r.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Open document
                    </a>
                  </div>
                )}

                {r.resource_type === "text" && (
                  <div className="flex flex-col gap-2">
                    <div className="text-sm text-gray-600">Text resource:</div>
                    <div className="p-3 border rounded bg-gray-50">
                      {r.link}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
