import Link from "next/link";

export default function Services() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold text-center text-blue-700 mb-10">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-3">Web Development</h2>
          <p>We build modern, responsive, and fast websites.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-3">Mobile Apps</h2>
          <p>We create Android and iOS applications.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-3">Cloud Solutions</h2>
          <p>We provide secure cloud hosting and deployment services.</p>
        </div>

      </div>

      <div className="text-center mt-10">
        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}