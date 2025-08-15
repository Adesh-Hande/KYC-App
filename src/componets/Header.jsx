import { Search } from "lucide-react";

const Header = () => {
  return (
    <div className="flex justify-between items-center bg-white shadow p-2">
      <div className="font-semibold text-gray-600">
        Home / Dashboard
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-gray-100 p-2 rounded-lg">
          <Search size={18} className="text-gray-500" />
          <input type="text" placeholder="Search intermediaries"
            className="bg-transparent outline-none px-2 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          {/* <img src="https://via.placeholder.com/32" alt="" className="rounded-full"/> */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

          <div>
            <div className="font-medium text-sm">Madhu Kumar</div>
            <div className="text-xs text-gray-500">May 19, 2024</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
