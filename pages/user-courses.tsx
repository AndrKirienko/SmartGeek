import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps(["UserCourseController"]);

export default function UserCoursesPage({
  UserCourseController: { data },
}: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">User Courses</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {data.map((uc: any) => (
          <div key={uc.id} className="p-2 border rounded mb-2">
            <span>
              {uc.id}. course_id: {uc.course_id} — student: {uc.user_id}{" "}
              <span className="font-semibold">{uc.status}</span>
            </span>
            <p>{uc.started_at}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
