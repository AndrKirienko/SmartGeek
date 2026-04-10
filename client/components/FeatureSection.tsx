const features = [
  {
    icon: (
      <svg
        className="mx-auto h-12 w-12 text-indigo-500 mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 1.343-3 3 0 .74.298 1.41.78 1.9l-1.86 4.65c-.168.42.103.88.557.88h7.046c.454 0 .725-.46.557-.88l-1.86-4.65A2.992 2.992 0 0015 11c0-1.657-1.343-3-3-3z"
        />
      </svg>
    ),
    title: "Structured Learning",
    description:
      "Courses are carefully organized into modules with step-by-step instructions, practical exercises, and clear learning goals. Perfect for beginners and advanced learners alike.",
  },
  {
    icon: (
      <svg
        className="mx-auto h-12 w-12 text-indigo-500 mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14l9-5-9-5-9 5 9 5z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z"
        />
      </svg>
    ),
    title: "Expert Mentors",
    description:
      "Learn from experienced professionals who provide guidance, feedback, and support throughout your learning journey. Our mentors are available to answer questions and help you progress faster.",
  },
  {
    icon: (
      <svg
        className="mx-auto h-12 w-12 text-indigo-500 mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Flexible Schedule",
    description:
      "Learn at your own pace with courses that fit your schedule. Watch lessons anytime, pause, rewind, and revisit lessons as many times as you need without pressure.",
  },
  {
    icon: (
      <svg
        className="mx-auto h-12 w-12 text-indigo-500 mb-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
    title: "Community & Support",
    description:
      "Join a vibrant community of learners. Ask questions, share experiences, and collaborate on projects. Our platform encourages interaction and peer support to boost your learning.",
  },
];

export default function FeatureSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
      {features.map((feature, index) => (
        <div key={index} className="text-center">
          <div className="mx-auto h-12 w-12 text-indigo-500 mb-4">
            {feature.icon}
          </div>
          <h3 className="font-bold mt-2 text-lg">{feature.title}</h3>
          <p className="text-gray-500 mt-2 text-sm">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
