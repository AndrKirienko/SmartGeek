export default function Home() {
  const pages = [
    "users",
    "categories",
    "courses",
    "modules",
    "lessons",
    "resources",
    "user_courses",
    "user_lessons",
    "messages",
  ];

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <div className="flex flex-col gap-2">
        {pages.map((p) => (
          <a
            key={p}
            href={`/${p}`}
            className="p-3 border rounded hover:bg-gray-100"
          >
            {p}
          </a>
        ))}
      </div>
    </div>
  );
}
