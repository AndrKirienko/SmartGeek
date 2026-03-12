import { GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { container } from "@server/di/container";
import Meta from "@components/Meta";
import UserCard from "@components/UserCard";
import { MentorsAPI } from "@utils/api/mentors.api";
import { useAppDispatch, useAppSelector } from "@store/hooks/redux";
import { fetchMentor } from "@store/slices/mentorReducer";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps(["UserController"]);

export default function MentorsPage({ UserController: { data: ssrData } }) {
  const dispatch = useAppDispatch();

  const { mentors, loading, error } = useAppSelector((state) => state.mentor);

  const [editingMentor, setEditingMentor] = useState<number | null>(null);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  useEffect(() => {
    if (ssrData?.length) {
      dispatch({ type: "mentor/FETCH_SUCCESS", payload: ssrData });
    } else {
      dispatch(fetchMentor());
    }
  }, []);

  async function refreshMentors() {
    dispatch(fetchMentor());
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await MentorsAPI.save({
      id: editingMentor ?? undefined,
      ...form,
    });

    if (res.code !== "success") {
      alert("Failed to save mentor");
      return;
    }

    setForm({ first_name: "", last_name: "", email: "" });
    setEditingMentor(null);

    dispatch(fetchMentor());
  }

  async function handleDelete(id: number | string) {
    const res = await MentorsAPI.delete(Number(id));
    if (res.code !== "success") {
      alert("Failed to delete mentor");
      return;
    }

    dispatch(fetchMentor());
  }

  function handleEdit(mentor: any) {
    setForm({
      first_name: mentor.first_name,
      last_name: mentor.last_name,
      email: mentor.email,
    });
    setEditingMentor(mentor.id);
  }

  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Meta
        title="Our Mentors"
        description="Meet the experts at SmartGeek. Get personalized guidance and professional insights from our experienced mentors."
      />

      <div className="container py-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-3xl">Our Mentors</h2>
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
          {mentors.map((u) => (
            <UserCard
              key={u.id}
              user={u}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </>
  );
}