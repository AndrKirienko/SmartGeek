import { GetServerSideProps } from "next";
import { useState } from "react";
import { UserService } from "@services/user.service";
import Meta from "@components/Meta";
import UserCard from "@components/UserCard";
import { xRead, xUpdate, xSave, xDelete } from "@utils/xFetch";

export const getServerSideProps: GetServerSideProps = async () => {
  const users = await UserService.getAllMentors();
  return { props: { users } };
};

export default function MentorsPage({ users }: { users: any[] }) {
  const [mentors, setMentors] = useState(users);
  const [loading, setLoading] = useState(false);
  const [editingMentor, setEditingMentor] = useState<number | null>(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  async function refreshMentors() {
    setLoading(true);
    const { data, error } = await xRead("/api/users/mentors");

    if (error) {
      alert("Failed to refresh mentors");
    } else {
      setMentors(data);
    }

    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const result = editingMentor
      ? await xUpdate(`/api/users/mentors/${editingMentor}`, form)
      : await xSave("/api/users/mentors", form);

    if (result.error) {
      alert("Failed to save mentor");
      return;
    }

    setForm({ first_name: "", last_name: "", email: "" });
    setEditingMentor(null);
    // await refreshMentors();
  }

  async function deleteMentor(id: number | string) {
    const { error } = await xDelete(`/api/users/mentors/${id}`);

    if (error) {
      console.error(error);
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

      <div className="container">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-2xl">Our Mentors</h2>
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
              onDelete={deleteMentor}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </>
  );
}
