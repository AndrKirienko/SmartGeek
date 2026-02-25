import Link from "next/link";
import FAQSection from "@components/FAQSection";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-indigo-800 via-60% to-blue-900 text-white">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-700/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[350px] bg-gray-900 rounded-full blur-3xl" />

        <div className="container relative py-28 md:py-36">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-center">
            Learn. Practice. Grow with SmartGeek
          </h1>

          <p className="w-full text-center mt-6 text-lg text-slate-200 max-w-3xl mx-auto">
            Online courses in various fields, structured material, and mentor
            support throughout the learning process. Everything you need for
            effective development — in one service.
          </p>

          <div className="flex justify-center">
            <Link
              href="/courses"
              className="mt-8 inline-block bg-white text-indigo-700 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-100 transition duration-300"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white border-indigo-100 border-t py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Why Choose SmartGeek?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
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
              <h3 className="font-bold mt-2 text-lg">Structured Learning</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Courses are carefully organized into modules with step-by-step
                instructions, practical exercises, and clear learning goals.
                Perfect for beginners and advanced learners alike.
              </p>
            </div>

            <div>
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
              <h3 className="font-bold mt-2 text-lg">Expert Mentors</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Learn from experienced professionals who provide guidance,
                feedback, and support throughout your learning journey. Our
                mentors are available to answer questions and help you progress
                faster.
              </p>
            </div>

            <div>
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
              <h3 className="font-bold mt-2 text-lg">Flexible Schedule</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Learn at your own pace with courses that fit your schedule.
                Watch lessons anytime, pause, rewind, and revisit lessons as
                many times as you need without pressure.
              </p>
            </div>

            <div>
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
              <h3 className="font-bold mt-2 text-lg">Community & Support</h3>
              <p className="text-gray-500 mt-2 text-sm">
                Join a vibrant community of learners. Ask questions, share
                experiences, and collaborate on projects. Our platform
                encourages interaction and peer support to boost your learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-indigo-800 text-white p-12 text-center">
        <h2 className="text-3xl font-bold">Ready to start learning?</h2>
        <Link
          href="/sign-up"
          className="mt-6 inline-block bg-white text-indigo-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          Join Now
        </Link>
      </section>
      <FAQSection />
    </div>
  );
}
