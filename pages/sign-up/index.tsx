import { Formik, Form, Field, ErrorMessage } from "formik";
import Link from "next/link";
import { useRouter } from "next/router";
import { AuthAPI } from "@utils/api/auth.api";
import Meta from "@components/Meta";

export default function SignUpPage() {
  const router = useRouter();

  return (
    <>
      <Meta title="Sign up" description="Create a SmartGeek account." />
      <div className="container flex flex-col items-center justify-center py-10">
        <div className="text-center max-w-md w-full">
          <h2 className="text-3xl font-bold text-indigo-900 mb-4">Sign up</h2>

          <Formik
            initialValues={{
              first_name: "",
              last_name: "",
              email: "",
              password: "",
            }}
            onSubmit={async (
              values,
              { setSubmitting, setErrors, resetForm }
            ) => {
              try {
                const res = await AuthAPI.register(values);

                if (res.code === "email_already_exists") {
                  setErrors({ email: res.message });
                  return;
                }

                if (res.code === "validation_error") {
                  setErrors(res.message);
                  return;
                }
                if (res.code === "success") {
                  resetForm();
                  router.push("/");
                }
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className="flex flex-col gap-6 bg-white p-6 rounded-lg shadow-md text-left">
                <div className="relative">
                  <label className="text-gray-700">First Name</label>
                  <Field
                    name="first_name"
                    placeholder="John"
                    className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2"
                  />
                  <ErrorMessage
                    name="first_name"
                    component="div"
                    className="text-red-500 text-xs absolute"
                  />
                </div>

                <div className="relative">
                  <label className="text-gray-700">Last Name</label>
                  <Field
                    name="last_name"
                    placeholder="Doe"
                    className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2"
                  />
                  <ErrorMessage
                    name="last_name"
                    component="div"
                    className="text-red-500 text-xs absolute"
                  />
                </div>

                <div className="relative">
                  <label className="text-gray-700">Email</label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="user@example.com"
                    className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs absolute"
                  />
                </div>

                <div className="relative">
                  <label className="text-gray-700">Password</label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-2"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-xs absolute"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg mt-2 disabled:bg-gray-400"
                >
                  {isSubmitting ? "Creating account..." : "Sign up"}
                </button>
              </Form>
            )}
          </Formik>

          <p className="mt-4 text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="text-indigo-600">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
