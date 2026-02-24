import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center py-10">
      <div className="text-center max-w-md">
        <h2 className="text-6xl font-bold text-indigo-900 mb-4">404</h2>
        <p className="text-2xl font-semibold text-gray-800 mb-2">
          Page not found
        </p>
        <p className="text-gray-500 mb-6">
          Unfortunately, the page you are looking for does not exist or has been
          deleted.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-3 rounded-lg transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 36 24"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M36 10H7.66l7.17-7.17L12 0 0 12l12 12 2.83-2.83L7.66 14H36v-4Z" />
          </svg>
          Back to the homepage
        </Link>
      </div>
    </div>
  );
}
