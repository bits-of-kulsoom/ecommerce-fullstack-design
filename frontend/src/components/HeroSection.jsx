
import bannerBg from '../assets/Image/backgrounds/Banner-board.png';
import photo from '../assets/Layout/HeroSectionIcons/photo.png'

export default function HeroSection() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden md:p-4">
      {/* Grid container: 1 col on mobile, 4 on tablet, 5 on large desktop */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
        
        {/* Left Sidebar (Hidden on Mobile) */}
        <div className="hidden md:block col-span-1 space-y-2 text-sm text-gray-600">
          <ul className="flex flex-col gap-2">
            <li className="p-2 bg-blue-50 text-gray-900 rounded font-medium cursor-pointer">Automobiles</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Clothes and wear</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Home interiors</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Computer and tech</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Tools, equipments</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Sports and outdoor</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Animals and pets</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">Machinery and tools</li>
            <li className="p-2 hover:bg-gray-50 rounded cursor-pointer">More category</li>
          </ul>
        </div>

        {/* Main Banner (Visible on all sizes with inline dynamic background) */}
        <div 
          className="col-span-1 md:col-span-2 lg:col-span-3 bg-teal-100 bg-cover bg-center bg-no-repeat relative rounded-md min-h-[200px] md:min-h-[350px] p-6 md:px-12 md:py-10"
          style={{ backgroundImage: `url(${bannerBg})` }}
        >
           {/* Text container overlay */}
           <div className="z-10 w-2/3">
             <h2 className="text-xl md:text-3xl text-gray-800 mb-4 leading-tight">
               Latest trending <br/> <span className="font-bold">Electronic items</span>
             </h2>
             <button className="bg-white text-gray-800 px-4 py-2 rounded shadow-sm text-sm font-medium hover:bg-gray-50 transition-colors">
               Learn more
             </button>
           </div>
        </div>

        {/* Right Widgets (Hidden on Mobile) */}
        <div className="hidden lg:flex col-span-1 flex-col gap-3">
          {/* User Welcome */}
          <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
            <div className="flex items-center gap-3 mb-3">
               <div className="w-10 h-10 bg-blue-200 rounded-full flex items-end justify-center text-xl"><img src={photo} alt="photo" /></div>
               <span className="text-sm text-gray-700">Hi, user<br/>let's get started</span>
            </div>
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded py-1.5 text-sm font-medium transition-colors mb-2">Join now</button>
            <button className="w-full bg-white hover:bg-gray-50 text-blue-500 border border-blue-200 rounded py-1.5 text-sm font-medium transition-colors">Log in</button>
          </div>
          {/* Orange Discount Banner */}
          <div className="bg-orange-400 text-white p-4 rounded-md text-sm font-medium flex-1 flex items-center">
            Get US $10 off with a new supplier
          </div>
          {/* Teal Quote Banner */}
          <div className="bg-teal-400 text-white p-4 rounded-md text-sm font-medium flex-1 flex items-center">
            Send quotes with supplier preferences
          </div>
        </div>

      </div>
    </div>
  );
}