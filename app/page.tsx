import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-800 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white/10 backdrop-blur-md shadow-lg sticky top-0">
        <h1 className="text-3xl font-bold tracking-wide">
          My Website
        </h1>

        <div className="space-x-6 font-medium">
          <Link href="/" className="hover:text-cyan-300 transition duration-300">
            Home
          </Link>

          <Link href="/about" className="hover:text-cyan-300 transition duration-300">
            About
          </Link>

          <Link href="/products" className="hover:text-cyan-300 transition duration-300">
            Products
          </Link>

          <Link href="/services" className="hover:text-cyan-300 transition duration-300">
            Services
          </Link>

          <Link href="/contact" className="hover:text-cyan-300 transition duration-300">
            Contact
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-[85vh] px-8">

        <h1 className="text-7xl font-extrabold mb-6">
          Welcome to
          <span className="block text-cyan-400">
            My Professional Website
          </span>
        </h1>

        <p className="text-xl text-gray-200 max-w-3xl leading-8">
          Build modern, responsive and beautiful websites using
          React, Next.js and Tailwind CSS. Experience a fast,
          clean and professional user interface.
        </p>

        <div className="mt-12 flex gap-6">

          <Link
            href="/products"
            className="bg-cyan-500 hover:bg-cyan-400 hover:scale-110 transition-all duration-300 px-8 py-4 rounded-xl text-lg font-semibold shadow-2xl"
          >
            Explore Products
          </Link>

          <Link
            href="/contact"
            className="border-2 border-white hover:bg-white hover:text-slate-900 hover:scale-110 transition-all duration-300 px-8 py-4 rounded-xl text-lg font-semibold"
          >
            Contact Us
          </Link>

        </div>

      </section>

    </main>
  );
}