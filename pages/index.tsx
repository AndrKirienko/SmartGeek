import Link from "next/link";
import FAQSection from "@/client/components/FAQSection";
import FeatureSection from "@/client/components/FeatureSection";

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
          <FeatureSection />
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
