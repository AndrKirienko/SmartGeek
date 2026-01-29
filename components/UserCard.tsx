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
}

const UserCard = ({ user }: UserCardProps) => {
  const roleStyles =
    user.role === "admin"
      ? "bg-purple-100 text-purple-700"
      : "bg-blue-100 text-blue-700";

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group">
      <div className="relative mb-4 h-40 w-full ">
        <img
          src={user.avatar}
          alt={`${user.first_name} avatar`}
          className="h-full w-full rounded-lg object-cover object-center relative z-10 border-2 border-white shadow-sm transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-col gap-1 mb-4">
        <h3 className="text-lg font-bold text-gray-900 leading-tight">
          {user.first_name} {user.last_name}
        </h3>
        <p className="text-sm text-gray-500 truncate max-w-[180px]">
          {user.email}
        </p>
      </div>

      <span
        className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${roleStyles}`}
      >
        {user.role}
      </span>
    </div>
  );
};

export default UserCard;
