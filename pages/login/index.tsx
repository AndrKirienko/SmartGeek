import Meta from "@components/Meta";
import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <Meta title="Login" description="Login to your SmartGeek account." />

      <div className="container flex flex-col items-center justify-center py-10">
        <div className="text-center max-w-md w-full">
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">Login</h2>
          <form className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow-md">
            <label className="flex flex-col text-left text-gray-700">
              Email
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="mt-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
            <label className="flex flex-col text-left text-gray-700">
              Password
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="mt-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition"
            >
              Login
            </button>
          </form>
          <p className="mt-4 text-gray-500 flex gap-1 justify-center">
            <span>Don't have an account?</span>
            <Link href="/sign-up" className="text-indigo-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
