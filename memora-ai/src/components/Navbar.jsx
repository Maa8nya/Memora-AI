import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-black text-white flex justify-between items-center p-4 border-b border-white/10">
      
      <h1 className="text-xl font-bold">Memora AI</h1>

      <div className="flex gap-6">
        <Link to="/home" className="hover:text-gray-300">
          Home
        </Link>

        <Link to="/feed" className="hover:text-gray-300">
          Feed
        </Link>
      </div>

    </div>
  );
}

export default Navbar;