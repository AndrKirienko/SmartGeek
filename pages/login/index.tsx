import { useRouter } from "next/router";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect } from "react";
import Meta from "@/client/components/Meta";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/client/store/reduxHooks";
import {
  selectAuthCode,
  selectAuthError,
  selectAuthLoading,
} from "@/client/store/entities/auth";
import { useContainer } from "@/client/di/ContainerContext";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

	const { Auth } = useContainer().cradle;

  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const code = useAppSelector(selectAuthCode);

  return (
    <>
      <Meta title="Login" description="Login to your SmartGeek account." />

      <div className="container flex flex-col items-center justify-center py-10">
        <div className="text-center max-w-md w-full">
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">Login</h2>

          <Formik
            initialValues={{ email: "", password: "" }}
            onSubmit={(values, { setSubmitting }) => {
              dispatch((Auth.login as any).request(values));
              setSubmitting(false);
            }}
          >
            {({ setErrors, setStatus, status }) => {
              useEffect(() => {
                if (!code) return;

                if (code === "success") {
                  router.push("/");
                  return;
                }
                if (code === "validation_error") {
                  setErrors(error as Record<string, string>);
                  return;
                }
                if (error) {
                  setStatus(error);
                }
              }, [code]);

              return (
                <Form className="flex flex-col gap-6 bg-white p-6 pb-7 rounded-lg shadow-md">
                  <div className="relative">
                    <label className="flex flex-col text-left text-gray-700">
                      Email
                    </label>
                    <Field
                      type="email"
                      name="email"
                      placeholder="user@example.com"
                      className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-xs absolute"
                    />
                  </div>
                  <div className="relative">
                    <label className="flex flex-col text-left text-gray-700">
                      Password
                    </label>
                    <Field
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-500 text-xs absolute"
                    />
                  </div>
                  <div className="relative">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition disabled:opacity-50"
                    >
                      {loading ? "Logging in..." : "Login"}
                    </button>
                    {status && (
                      <div className="w-full mt-1 text-xs text-red-500 text-center absolute">
                        {status}
                      </div>
                    )}
                  </div>
                </Form>
              );
            }}
          </Formik>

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
