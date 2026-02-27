import { GetServerSideProps } from "next";
import { container } from "@server/di/container";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps(["MessageController"]);

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat("uk-UA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(dateString));
};

export default function MessagesPage({ MessageController: { data } }: any) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Messages</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="mt-4">
        {data.map((m: any) => (
          <div
            key={m.id}
            className="p-2 border rounded mb-2 flex flex-col gap-2"
          >
            <span>
              {m.id}. {m.message}
            </span>
            <span>Course: {m.user_course_id}</span>
            <span>Sender: {m.sender_user_id}</span>
            <span>Date: {formatDate(m.created_at)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
