import { Link, NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Company</h3>
          <ul className="space-y-2">
            <li><NavLink to="/about" className={({isActive}) => isActive ? "text-blue-600" : ""}>About Us</NavLink></li>
            <li><NavLink to="/careers" className={({isActive}) => isActive ? "text-blue-600" : ""}>Careers</NavLink></li>
            <li><NavLink to="/press" className={({isActive}) => isActive ? "text-blue-600" : ""}>Press</NavLink></li>
            <li><NavLink to="/blog" className={({isActive}) => isActive ? "text-blue-600" : ""}>Blog</NavLink></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Products</h3>
          <ul className="space-y-2">
            <li><NavLink to="/pricing" className={({isActive}) => isActive ? "text-blue-600" : ""}>Pricing</NavLink></li>
            <li><NavLink to="/features" className={({isActive}) => isActive ? "text-blue-600" : ""}>Features</NavLink></li>
            <li><NavLink to="/integrations" className={({isActive}) => isActive ? "text-blue-600" : ""}>Integrations</NavLink></li>
            <li><NavLink to="/api" className={({isActive}) => isActive ? "text-blue-600" : ""}>API</NavLink></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Support</h3>
          <ul className="space-y-2">
            <li><NavLink to="/help" className={({isActive}) => isActive ? "text-blue-600" : ""}>Help Center</NavLink></li>
            <li><NavLink to="/docs" className={({isActive}) => isActive ? "text-blue-600" : ""}>Documentation</NavLink></li>
            <li><NavLink to="/community" className={({isActive}) => isActive ? "text-blue-600" : ""}>Community</NavLink></li>
            <li><NavLink to="/contact" className={({isActive}) => isActive ? "text-blue-600" : ""}>Contact Us</NavLink></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-bold text-lg mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><NavLink to="/privacy" className={({isActive}) => isActive ? "text-blue-600" : ""}>Privacy Policy</NavLink></li>
            <li><NavLink to="/terms" className={({isActive}) => isActive ? "text-blue-600" : ""}>Terms of Service</NavLink></li>
            <li><NavLink to="/cookies" className={({isActive}) => isActive ? "text-blue-600" : ""}>Cookie Policy</NavLink></li>
          </ul>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        &copy; 2025 Your Company. All rights reserved.
      </div>
    </footer>
  );
}
