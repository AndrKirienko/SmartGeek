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
  const roleStyles =
    user.role === "admin"
      ? "bg-purple-100 text-purple-700"
      : "bg-blue-100 text-blue-700";

  return (
    <div className="perspective-1000 w-full h-[350px] group">
      <div className="relative w-full h-full transition-transform duration-700 preserve-3d group-hover:rotate-y-180">
        <div className="absolute inset-0 backface-hidden bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg">
            <img
              src={user.avatar || "/avatar-placeholder.png"}
              alt={`${user.first_name}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-1 mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              {user.first_name} {user.last_name}
            </h3>
            <p className="text-sm text-gray-500 truncate max-w-[180px]">
              {user.email}
            </p>
          </div>

          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full uppercase ${roleStyles}`}
          >
            {user.role}
          </span>

          <p className="mt-4 text-xs text-gray-400 italic">Hover to control</p>
        </div>

        <div className="absolute inset-0 backface-hidden bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-inner flex flex-col justify-center items-center gap-4 rotate-y-180">
          <h3 className="text-gray-700 font-medium mb-2">Actions</h3>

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
  );
};

export default UserCard;
