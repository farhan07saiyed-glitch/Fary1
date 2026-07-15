import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="max-w-3xl bg-white rounded-2xl shadow-xl p-10 text-center">

        <h1 className="text-5xl font-bold text-blue-700 mb-6">
          About Us
        </h1>

        <p className="text-gray-700 text-lg mb-4">
          We are passionate about creating modern, responsive, and
          user-friendly websites using React and Next.js.
        </p>

        <p className="text-gray-600 mb-8">
          Our mission is to provide innovative web solutions with beautiful
          designs, excellent performance, and a great user experience.
        </p>

        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}