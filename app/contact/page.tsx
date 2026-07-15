import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">

        <h1 className="text-4xl font-bold text-blue-700 mb-5">
          Contact Us
        </h1>

        <p>Email : info@example.com</p>
        <p>Phone : +91 9876543210</p>
        <p>Location : Gujarat, India</p>

        <Link href="/" className="mt-6 inline-block text-blue-600 font-bold">
          Home
        </Link>

      </div>
    </main>
  );
}