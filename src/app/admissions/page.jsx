"use client";

import { useState } from "react";

const ADMISSION_STEPS = [
  "Submit Application",
  "Written Test",
  "Interview",
  "Final Confirmation",
];

const ELIGIBILITY_LIST = [
  "Age must meet class admission requirements",
  "Strong previous academic record",
  "Good discipline and character",
  "Medically fit for cadet training",
];

const DOCUMENTS_LIST = [
  "Birth Certificate (Copy)",
  "B-Form / CNIC of Student & Parents",
  "School Leaving Certificate",
  "Passport Size Photographs",
  "Previous Academic Mark Sheets",
];

const TEST_DETAILS = [
  "Written Test (English, Math, Science, Urdu)",
  "Interview with School Panel",
  "Physical Fitness Assessment (if required)",
];

const FORM_FIELDS = [
  { label: "Student Name", type: "text" },
  { label: "Parent Name", type: "text" },
  { label: "Class Applying For", type: "text" },
  { label: "Phone Number", type: "tel" },
  { label: "Email", type: "email" },
];

export default function AdmissionsPage() {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };


  return (
    <main className="max-w-7xl mx-auto px-6 py-28">

      {/* Page Header */}
      <section className="text-center mb-20">
        <h1 className="text-5xl font-bold text-(--color-primary)">Admissions</h1>
        <p className="mt-4 text-lg text-(--color-secondary) max-w-3xl mx-auto">
          Karachi Cadet School welcomes disciplined and motivated students. Below is the complete admission process and inquiry details.
        </p>
      </section>

      {/* Admission Process */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-(--color-primary) text-center mb-10">
          Admission Process
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {ADMISSION_STEPS.map((step, i) => (
            <div
              key={i}
              className="border border-(--color-secondary) p-6 rounded-xl text-center hover:bg-(--color-secondary)/10 transition cursor-pointer"
            >
              <p className="text-xl font-semibold text-(--color-primary)">
                Step {i + 1}
              </p>
              <p className="mt-2 text-(--color-secondary)">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-(--color-primary) text-center mb-8">
          Eligibility Criteria
        </h2>

        <ul className="space-y-3 text-lg text-(--color-secondary) max-w-3xl mx-auto">
          {ELIGIBILITY_LIST.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      </section>

      {/* Required Documents */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-(--color-primary) text-center mb-8">
          Required Documents
        </h2>

        <ul className="space-y-3 text-lg text-(--color-secondary) max-w-3xl mx-auto">
          {DOCUMENTS_LIST.map((doc, i) => (
            <li key={i}>• {doc}</li>
          ))}
        </ul>
      </section>

      {/* Admission Test */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-(--color-primary) text-center mb-8">
          Admission Test Details
        </h2>

        <div className="max-w-3xl mx-auto text-lg text-(--color-secondary) space-y-3">
          {TEST_DETAILS.map((test, i) => (
            <p key={i}>• {test}</p>
          ))}
        </div>
      </section>

      {/* Downloads */}
      <section className="mb-20 text-center">
        <h2 className="text-3xl font-bold text-(--color-primary) mb-6">
          Important Downloads
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          <button className="bg-(--color-primary) text-(--color-accent) px-6 py-3 rounded-lg hover:opacity-90 cursor-pointer">
            Download Prospectus
          </button>

          <button className="bg-(--color-secondary) text-(--color-accent) px-6 py-3 rounded-lg hover:opacity-90 cursor-pointer">
            Printable Admission Form
          </button>
        </div>
      </section>

      {/* Admission Inquiry Form */}
      <section className="bg-(--color-primary) p-10 rounded-2xl">
        <h2 className="text-3xl font-bold text-(--color-accent) text-center mb-10">
          Admission Form
        </h2>

        <form 
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto space-y-6">

          {FORM_FIELDS.map((field, i) => (
            <div key={i}>
              <label className="block text-(--color-accent) font-medium mb-2">
                {field.label}
              </label>

              <input
                type={field.type}
                className="w-full text-(--color-accent) border border-(--color-accent) px-4 py-3 rounded-lg focus:outline-none focus:border-(--color-accent)"
                required
              />
            </div>
          ))}

          <div>
            <label className="block text-(--color-accent) font-medium mb-2">
              Message
            </label>

            <textarea
              rows={4}
              className="w-full text-(--color-accent) border border-(--color-accent) px-4 py-3 rounded-lg focus:outline-none focus:border-(--color-accent)"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-(--color-secondary) text-(--color-accent) py-4 rounded-lg text-lg font-semibold hover:opacity-90 cursor-pointer"
          >
            Submit
          </button>

          <p className="text-center text-sm text-(--color-secondary) mt-4">
            reCAPTCHA will be integrated in production.
          </p>

        </form>
      </section>

      {showToast && (
        <div
          className={`
            fixed bottom-0 left-1/2 -translate-x-1/2
            bg-green-600 text-white px-6 py-3 rounded-lg
            transition-transform duration-500 ease-in-out
            ${showToast ? "-translate-y-5" : "translate-y-full"}
          `}
        >
          ✅ Form submitted successfully!
        </div>
      )}

    </main>
  );
}
