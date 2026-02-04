import Link from "next/link";

interface User {
  id: number | string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  avatar: string;
}

interface UserCardProps {
  user: User;
  onDelete?: (id: number | string) => void;
  onEdit?: (user: User) => void;
}

const UserCard = ({ user, onDelete, onEdit }: UserCardProps) => {
  return (
    <div className="w-full h-[450px]">
      <div className="relative w-full h-full rounded-xl overflow-hidden shadow-sm">
        <img
          src={user.avatar || "/avatar-placeholder.png"}
          alt={`${user.first_name} ${user.last_name}`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end p-6">
          <h3 className="text-lg font-bold text-white leading-tight flex gap-1 flex-wrap max-w-full">
            <span className="truncate">{user.first_name}</span>
            <span className="truncate">{user.last_name}</span>
          </h3>

          <p className="text-sm text-gray-300 truncate">{user.email}</p>

          <Link
            href={`/mentors/${user.id}`}
            className="group inline-flex items-center gap-2 mt-3 text-sm font-medium text-indigo-300 transition-all duration-200 hover:text-indigo-200"
          >
            <span>View profile</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 36 24"
              aria-hidden="true"
              className="h-4 w-4 fill-current rotate-180 transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
            </svg>
          </Link>
          <div className="flex flex-col gap-3 w-full mt-3">
            {onEdit && (
              <button
                onClick={() => onEdit(user)}
                className="w-full py-2 px-4 bg-yellow-400 text-white font-semibold rounded-lg hover:bg-yellow-500 transition-colors shadow-sm"
              >
                Edit
              </button>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(user.id)}
                className="w-full py-2 px-4 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors shadow-sm"
              >
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
