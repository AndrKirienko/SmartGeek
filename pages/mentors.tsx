import { GetServerSideProps } from "next";
import { UserService } from "../server/services/user.service";
import Meta from "../components/Meta";
import UserCard from "../components/UserCard";

export const getServerSideProps: GetServerSideProps = async () => {
  const users = await UserService.getAllMentors();
  return { props: { users } };
};

export default function UsersPage({ users }: { users: any[] }) {
  return (
    <>
      <Meta
        title="Our Mentors"
        description="Meet the experts at SmartGeek. Get personalized guidance and professional insights from our experienced mentors."
      />
      <div className="container">
        <h2 className="font-bold text-2xl mb-4">Our Mentors</h2>
        <p className="w-full md:w-1/2 mt-4">
          Meet the experts at SmartGeek. Get personalized guidance and
          professional insights from our experienced mentors.
        </p>

        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
          {users.map((u) => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      </div>
    </>
  );
}
