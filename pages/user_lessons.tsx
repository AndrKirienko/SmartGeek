import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps = async () => {
  const { UserLessonService } = container.cradle;

  return {
    props: {
      userLessons: await UserLessonService.getAll(),
    },
  };
};

export default function UserLessonsPage({ userLessons }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">User Lessons</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {userLessons.map((ul: any) => (
          <div key={ul.id} className="p-2 border rounded mb-2">
            <span>
              {ul.id}. lesson_id: {ul.lesson_id} — student: {ul.user_id}{" "}
              <span className="font-semibold">{ul.status}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
