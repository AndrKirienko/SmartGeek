import { GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { container } from "@server/di/container";
import Meta from "@/client/components/Meta";
import UserCard from "@/client/components/UserCard";
import { useAppDispatch } from "@/client/store/reduxHooks";
import { useContainer } from "@/client/di/ClientContainer";
import CourseCard from "@/client/components/CourseCard";
import { useActions } from "@/client/store/useEntity";
import { useSelector } from "react-redux";
import { RootState } from "@/client/store";

// export const getServerSideProps: GetServerSideProps =
//   container.cradle.composeServerSideProps([
//     "UserController",
//     "CourseController",
//   ]);

// export default function MentorsPage({
//   UserController: data,
//   CourseController: coursesData,
// }) {
export default function MentorsPage() {
  const dispatch = useAppDispatch();

  const { User } = useContainer().cradle;

  const {
    read: readUsers,
    save: saveUser,
    delete: deleteUser,
  } = useActions("User");
  const { read: readCourses } = useActions("Course");

  const mentors = useSelector((state: RootState) => state.entities.users);
  const courses = useSelector((state: RootState) => state.entities.courses);

  const [editingMentor, setEditingMentor] = useState<number | null>(null);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  useEffect(() => {
    readUsers();
    readCourses();
    // dispatch({ type: "READ_USER", payload: data });
  }, []);

  function refreshMentors() {
    readUsers();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (editingMentor === null) return;
    saveUser({ id: editingMentor, ...form });
    setForm({ first_name: "", last_name: "", email: "" });
    setEditingMentor(null);
  }

  function deleteMentor(id: number | string) {
    deleteUser(id);
  }

  function handleEdit(mentor: any) {
    setForm({
      first_name: mentor.first_name,
      last_name: mentor.last_name,
      email: mentor.email,
    });
    setEditingMentor(mentor.id);
  }

  return (
    <>
      <Meta
        title="Our Mentors"
        description="Meet the experts at SmartGeek. Get personalized guidance and professional insights from our experienced mentors."
      />

      <div className="container py-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-2xl">
            <span>Our Mentors</span>
          </h2>
          <button
            onClick={refreshMentors}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
          >
            Refresh mentors
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-8 flex flex-col gap-4 max-w-md"
        >
          <input
            type="text"
            placeholder="First Name"
            value={form.first_name}
            onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={form.last_name}
            onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Update Mentor
          </button>
        </form>

        <p className="w-full md:w-1/2 mt-4">
          Meet the experts at SmartGeek. Get personalized guidance and
          professional insights from our experienced mentors.
        </p>
        <div className="flex gap-4">
          <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
            {Object.values(mentors).map((m: any) => (
              <UserCard
                key={m.id}
                user={m}
                onDelete={deleteMentor}
                onEdit={handleEdit}
              />
            ))}
          </div>
          <div className="mt-10 grid max-w-[280px] gap-6">
            {Object.values(courses).map((c: any) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
