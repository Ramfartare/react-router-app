export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn.pixabay.com/photo/2017/03/27/13/00/hands-2178566_1280.jpg"
            alt="About Us"
            className="rounded-2xl shadow-lg w-80 md:w-full"
          />
        </div>

        {/* Right Side - Content */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Welcome to our website! We are passionate about building modern web
            applications that are fast, responsive, and user-friendly. Our team
            specializes in React, Tailwind CSS, and modern JavaScript
            frameworks.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our mission is to deliver high-quality digital solutions that help
            businesses grow and users enjoy seamless experiences.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
