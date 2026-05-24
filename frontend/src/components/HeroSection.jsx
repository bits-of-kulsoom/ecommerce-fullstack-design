// src/components/HeroSection.jsx
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import bannerBg from '../assets/Image/backgrounds/Banner-board.png';
import photo from '../assets/Layout/HeroSectionIcons/photo.png';

export default function HeroSection() {
  const { user } = useAuth();

  const categories = [
    { name: 'Tech & Gadgets', value: 'tech' },
    { name: 'Home Furniture', value: 'furniture' },
    { name: 'Clothing & Wear', value: 'clothing' },
    { name: 'Cosmetics', value: 'cosmetics' },
    { name: 'Other Accessories', value: 'other' }
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden md:p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
        
        {/* Left Sidebar */}
        <div className="hidden md:block col-span-1 space-y-2 text-sm text-gray-600">
          <ul className="flex flex-col gap-2">
            {categories.map((cat, idx) => (
              <li key={idx}>
                <Link 
                  to={`/products?category=${cat.value}`}
                  className="block p-2 hover:bg-blue-50 hover:text-gray-900 rounded transition-colors cursor-pointer"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="block p-2 hover:bg-blue-50 hover:text-gray-900 rounded transition-colors cursor-pointer font-medium text-blue-600">
                View all categories
              </Link>
            </li>
          </ul>
        </div>

        {/* Main Banner */}
        <div 
          className="col-span-1 md:col-span-2 lg:col-span-3 bg-teal-100 bg-cover bg-center bg-no-repeat relative rounded-md min-h-[200px] md:min-h-[350px] p-6 md:px-12 md:py-10"
          style={{ backgroundImage: `url(${bannerBg})` }}
        >
           <div className="z-10 w-2/3">
             <h2 className="text-xl md:text-3xl text-gray-800 mb-4 leading-tight">
               Latest trending <br/> <span className="font-bold">Electronic items</span>
             </h2>
             <Link to="/products?category=tech" className="inline-block bg-white text-gray-800 px-4 py-2 rounded shadow-sm text-sm font-medium hover:bg-gray-50 transition-colors">
               Learn more
             </Link>
           </div>
        </div>

        {/* Right Widgets */}
        <div className="hidden lg:flex col-span-1 flex-col gap-3">
          <div className="bg-blue-50 p-4 rounded-md border border-blue-100 flex flex-col justify-between h-auto">
            {user ? (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-sm text-gray-700 font-medium leading-tight">
                    Hi, {user.name || 'User'}<br/>
                    <span className="text-xs text-gray-500 font-normal">What are you in the mood for today?</span>
                  </span>
                </div>
                <Link to="/products" className="w-full text-center bg-blue-500 hover:bg-blue-600 text-white rounded py-1.5 text-sm font-medium transition-colors mb-2">
                  Browse Storefront
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="w-full text-center bg-white hover:bg-gray-50 text-blue-600 border border-blue-200 rounded py-1.5 text-sm font-medium transition-colors">
                    Admin Panel
                  </Link>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 bg-blue-200 rounded-full flex items-end justify-center text-xl overflow-hidden">
                     <img src={photo} alt="photo" className="w-full h-full object-cover" />
                   </div>
                   <span className="text-sm text-gray-700">Hi, user<br/>let's get started</span>
                </div>
                <Link to="/register" className="w-full text-center bg-blue-500 hover:bg-blue-600 text-white rounded py-1.5 text-sm font-medium transition-colors mb-2 block">
                  Join now
                </Link>
                <Link to="/login" className="w-full text-center bg-white hover:bg-gray-50 text-blue-500 border border-blue-200 rounded py-1.5 text-sm font-medium transition-colors block">
                  Log in
                </Link>
              </>
            )}
          </div>

          <div className="bg-orange-400 text-white p-4 rounded-md text-sm font-medium flex-1 flex items-center">
            Get US $10 off with a new supplier
          </div>
          <div className="bg-teal-400 text-white p-4 rounded-md text-sm font-medium flex-1 flex items-center">
            Send quotes with supplier preferences
          </div>
        </div>

      </div>
    </div>
  );
}