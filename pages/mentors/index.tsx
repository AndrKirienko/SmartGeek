import { GetServerSideProps } from "next";
import { useState } from "react";
import { container } from "@server/di/container";
import Meta from "@components/Meta";
import UserCard from "@components/UserCard";
import { useAppDispatch, useAppSelector } from "@store/hooks/reduxHooks";
import { mentorsActions } from "@store/slices/mentors/mentorsSlice";
import {
  selectMentorsList,
  selectMentorsLoading,
} from "@store/slices/mentors/mentorsSelectors";

import { MentorsAPI } from "@utils/api/mentors.api";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/store";
// import { CountActionType } from "@/store/slices/counterReducer";

export const getServerSideProps: GetServerSideProps =
  container.cradle.composeServerSideProps(["UserController"]);

export default function MentorsPage({ UserController: { data } }) {
  // const count = useSelector((state: RootState) => state.count);
  const dispatch = useAppDispatch();

  const mentors = useAppSelector(selectMentorsList);
  const loading = useAppSelector(selectMentorsLoading);

  // const [mentors, setMentors] = useState(data);
  // const [loading, setLoading] = useState(false);
  const [editingMentor, setEditingMentor] = useState<number | null>(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  const displayMentors = mentors.length > 0 ? mentors : data;

  async function refreshMentors() {
    dispatch(mentorsActions.readMentorsRequest());
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const error = await MentorsAPI.save({
      id: editingMentor ?? undefined,
      ...form,
    });

    if (error.code !== "success") {
      alert("Failed to save mentor");
      return;
    }

    setForm({ first_name: "", last_name: "", email: "" });
    setEditingMentor(null);
    // await refreshMentors();
  }

  async function deleteMentor(id: number | string) {
    const error = await MentorsAPI.delete(Number(id));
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
        {/* <div>
          <div>Count is: {count}</div>
          <div className="flex gap-4">
            <button
              onClick={() => {
                dispatch({ type: CountActionType.INCREMENT });
              }}
              className="w-10 h-10 bg-blue-400 p-2 rounded-lg active:-scale-95 hover:bg-blue-500"
            >
              +
            </button>
            <button
              onClick={() => {
                dispatch({ type: CountActionType.DECREMENT });
              }}
              className="w-10 h-10 bg-blue-400 p-2 rounded-lg active:-scale-95 hover:bg-blue-500"
            >
              -
            </button>
          </div>
        </div> */}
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
          {displayMentors.map((m) => (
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
