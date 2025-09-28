import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="text-center">
        
        {/* 404 Code */}
        <h1 className="text-6xl font-bold text-blue-600">404</h1>
        
        {/* Message */}
        <p className="mt-4 text-xl font-semibold text-gray-800">
          Oops! Page not found
        </p>
        <p className="mt-2 text-gray-600">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        
        {/* Back to Home Button */}
        <div className="mt-6">
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Go Back Home
          </Link>
        </div>
        
      </div>
    </div>
  );
}
