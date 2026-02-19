import { useState } from "react";

const faqs = [
  {
    question: "Who can create courses on SmartGeek?",
    answer:
      "Only the administrator. They can create courses, modules, lessons, resources, and assign mentors.",
  },
  {
    question: "How can students track their progress?",
    answer:
      "Students can see the lessons they have completed, the percentage of the course they have completed, and can continue from where they left off.",
  },
  {
    question: "Can mentors communicate with students?",
    answer:
      "Yes, mentors can see a list of their students and communicate with them via the built-in chat.",
  },
  {
    question: "What should I do if I want to change courses?",
    answer:
      "Just go to the courses section and select the one you want. Your progress in the current course will be saved.",
  },
  {
    question: "How long does it take to complete a course?",
    answer:
      "It depends on the course and your pace. Most courses can be completed in a few weeks, but you can learn at your own speed without strict deadlines.",
  },
  {
    question: "What equipment do I need to participate?",
    answer:
      "You just need a laptop or desktop with a stable internet connection. No advanced hardware is required.",
  },
  {
    question: "Are the courses suitable for beginners?",
    answer:
      "Absolutely. All courses are structured to guide beginners step by step, while also offering challenges for more advanced learners.",
  },
  {
    question: "Can I access the courses after finishing them?",
    answer:
      "Yes, all course materials remain available after completion so you can review them anytime.",
  },
  {
    question: "Is there a certificate after completing a course?",
    answer:
      "Currently, we provide progress tracking but certificates are not issued. Focus is on practical learning and skills.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            FAQ — Frequently Asked Questions
          </h2>
          <div className="mx-auto space-y-[2px] bg-indigo-50 p-[2px] rounded-lg overflow-hidden">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden bg-white first:rounded-t-lg last:rounded-b-lg`}
                >
                  <button
                    onClick={() => toggleIndex(index)}
                    className={`w-full font-medium text-left px-4 py-5 flex justify-between gap-1 items-center`}
                  >
                    <span>{faq.question}</span>
                    <span className="ml-2 flex-shrink-0">
                      {isOpen ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 48 48"
                          className="h-6 w-6 fill-current text-indigo-500"
                          aria-hidden="true"
                        >
                          <path d="M14.83 30.83 24 21.66l9.17 9.17L36 28 24 16 12 28l2.83 2.83Z" />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 48 48"
                          className="h-6 w-6 fill-current text-indigo-500"
                          aria-hidden="true"
                        >
                          <path d="M14.83 16.42 24 25.59l9.17-9.17L36 19.25l-12 12-12-12 2.83-2.83Z" />
                        </svg>
                      )}
                    </span>
                  </button>

                  <div
                    className={`px-5 text-gray-700 ${
                      isOpen ? "pb-5  max-h-[500px]" : "py-0 max-h-0"
                    }`}
                  >
                    <p className="text-sm line-clamp-[24] text-justify">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
