import { GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { container } from "@server/di/container";
import Meta from "@components/Meta";
import UserCard from "@components/UserCard";
import { useAppDispatch, useAppSelector } from "@store/reduxHooks";
import {
  actionReadMentorsPending,
  actionReadMentorsFulfilled,
  selectMentorsError,
  selectMentorsList,
  selectMentorsLoading,
} from "@store/features/mentors";
import { xDelete, xSave } from "@utils/xFetch";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps(["UserController"]);

export default function MentorsPage({ UserController: { data } }) {
  const dispatch = useAppDispatch();

  const mentors = useAppSelector(selectMentorsList);
  const loading = useAppSelector(selectMentorsLoading);
  const error = useAppSelector(selectMentorsError);

  useEffect(() => {
    dispatch(actionReadMentorsFulfilled(data));
  }, []);

  const [editingMentor, setEditingMentor] = useState<number | null>(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  function refreshMentors() {
    dispatch(actionReadMentorsPending());
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const error = await xSave(
      `/api/users${editingMentor ? `/${editingMentor}` : ""}`,
      { id: editingMentor ?? undefined, ...form }
    );

    if (error.code !== "success") {
      alert("Failed to save mentor");
      return;
    }

    setForm({ first_name: "", last_name: "", email: "" });
    setEditingMentor(null);
    // await refreshMentors();
  }

  async function deleteMentor(id: number | string) {
    const error = await xDelete(`/api/users/${Number(id)}`);
    if (error.code !== "success") {
      alert("Failed to delete mentor");
      return;
    }

    // await refreshMentors();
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
            {error && <span className="ml-3">{error}</span>}
          </h2>
          <button
            onClick={refreshMentors}
            disabled={loading}
            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh mentors"}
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
            {editingMentor ? "Update Mentor" : "Create Mentor"}
          </button>
        </form>

        <p className="w-full md:w-1/2 mt-4">
          Meet the experts at SmartGeek. Get personalized guidance and
          professional insights from our experienced mentors.
        </p>

        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
          {mentors.map((m) => (
            <UserCard
              key={m.id}
              user={m}
              onDelete={deleteMentor}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </>
  );
}
