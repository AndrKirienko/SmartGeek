import { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch("http://localhost:3000/api/users");
  if (!res.ok) {
    return { props: { users: [] } };
  }

  const users = await res.json();
  return { props: { users } };
};

export default function UsersPage({ users }: { users: any[] }) {
  return (
    <div className="p-6">
      <h2 className="font-bold text-4xl mb-5">Users</h2>
      <a
        href={`/`}
        className="p-3 border inline-block rounded hover:bg-gray-100"
      >
        Go to Dashboard
      </a>
      <div className="flex flex-col gap-3 mt-4">
        {users.map((u) => (
          <div key={u.id} className="flex gap-2 items-center">
            <img
              src={u.avatar}
              alt={u.avatar}
              className="h-12 w-12 rounded-full object-cover"
            />
            <span className="text-lg">
              {u.first_name} {u.last_name} — {u.email}.{" "}
              <span className="font-semibold">Role: {u.role}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
