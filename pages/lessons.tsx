import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps =
  container.cradle.LessonController.SSRHandler("/lessons");
  
// export const getServerSideProps: GetServerSideProps = async () =>
//   await container.cradle.LessonController.SSRHandler("/lessons")();

export default function LessonsPage({ data: lessons }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Lessons</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {lessons.map((l: any) => (
          <div key={l.id} className="p-2 border rounded mb-2">
            <span>
              {l.id}. {l.title}{" "}
              <span className="font-semibold">Order: {l.lesson_order}</span>
            </span>
            <p className="mt-3">{l.description}</p>
            <span>{l.created_at}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
