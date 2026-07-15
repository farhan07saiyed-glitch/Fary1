import Link from "next/link";

export default function Products() {
  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">

        <h1 className="text-4xl font-bold text-blue-700 mb-5">
          Our Products
        </h1>

        <ul className="text-lg space-y-3">
          <li>💻 Website Development</li>
          <li>📱 Mobile Applications</li>
          <li>🛒 E-Commerce Solutions</li>
          <li>☁ Cloud Services</li>
        </ul>

        <Link href="/" className="mt-6 inline-block text-blue-600 font-bold">
          Home
        </Link>

      </div>
    </main>
  );
}