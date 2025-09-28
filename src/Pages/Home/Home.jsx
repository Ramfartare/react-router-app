import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
  return (
    <div className="flex flex-col">

      {/* ===== 1. Hero Section ===== */}
      <section className="bg-blue-600 text-white min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20">
        {/* Left Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Build Modern Web Apps Effortlessly
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Fast, responsive, and scalable applications with React, Vite, Tailwind CSS, and best practices.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&h=400&q=80"
            alt="Web development illustration"
            className="rounded-xl shadow-lg w-full md:w-4/5"
          />
        </div>
      </section>

      {/* ===== 2. Features Section ===== */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <img src="https://img.icons8.com/ios-filled/64/0000/rocket.png" alt="Fast Performance" className="mx-auto mb-4"/>
              <h3 className="font-semibold text-xl mb-2">Fast Performance</h3>
              <p className="text-gray-600 text-sm">Optimized applications for speed and efficiency.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <img src="https://img.icons8.com/ios-filled/64/0000/design.png" alt="Modern Design" className="mx-auto mb-4"/>
              <h3 className="font-semibold text-xl mb-2">Modern Design</h3>
              <p className="text-gray-600 text-sm">Responsive and visually appealing UI with Tailwind CSS.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <img src="https://img.icons8.com/ios-filled/64/0000/lock--v1.png" alt="Secure" className="mx-auto mb-4"/>
              <h3 className="font-semibold text-xl mb-2">Secure</h3>
              <p className="text-gray-600 text-sm">Follow best practices for secure React applications.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <img src="https://img.icons8.com/ios-filled/64/0000/settings.png" alt="Customizable" className="mx-auto mb-4"/>
              <h3 className="font-semibold text-xl mb-2">Customizable</h3>
              <p className="text-gray-600 text-sm">Easy to extend and integrate with modern tools.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ===== 3. Call-to-Action Section ===== */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to start your project?
          </h2>
          <p className="mb-8 text-lg md:text-xl">
            Contact us today and let's build something amazing together.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
}
