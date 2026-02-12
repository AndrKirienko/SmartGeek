interface Category {
  id: number;
  title: string;
  cover_image: string | null;
}

interface CategoryCardProps {
  category: Category;
  isActive?: boolean;
}
const CategoryCard = ({ category, isActive }: CategoryCardProps) => {
  const isAllCourses = category.id === 0;

  return (
    <div
      className={`
      relative group cursor-pointer overflow-hidden rounded-xl border transition-all duration-300
      ${
        isActive
          ? "border-blue-600 bg-blue-50 ring-2 ring-blue-500/20"
          : "border-gray-200 bg-white hover:border-blue-300"
      }
    `}
    >
      <div className="flex items-center gap-4 p-3 min-h-[74px]">
        {!isAllCourses && (
          <div className="h-12 w-1/2 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
            {category.cover_image ? (
              <img
                src={category.cover_image}
                alt={category.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center font-bold
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {category.title.charAt(0)}
              </div>
            )}
          </div>
        )}

        <div
          className={`flex flex-col ${
            isAllCourses ? "w-full items-center text-center" : ""
          }`}
        >
          <span
            className={`text-sm font-semibold transition-colors
            ${
              isActive
                ? "text-blue-700"
                : "text-gray-900 group-hover:text-blue-600"
            }`}
          >
            {category.title}
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">
            {isAllCourses ? "Reset filters" : "Filter by category"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
