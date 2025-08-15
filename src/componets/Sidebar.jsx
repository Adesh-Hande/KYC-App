import { Home, FileText, CreditCard, Copy, Bell } from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, label: "Dashboard" },
    { icon: <FileText size={20} />, label: "Applications" },
    { icon: <CreditCard size={20} />, label: "Billing" },
    { icon: <Copy size={20} />, label: "Rate Card" },
    { icon: <Copy size={20} />, label: "Agreement Copy" },
    { icon: <Bell size={20} />, label: "Notices" },
  ];

  return (
    <div className="bg-white shadow h-screen w-40 p-4 flex flex-col text-[13px] text-gray-400">
      <div className="mb-6 text-lg font-bold flex justify-center"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
</svg>
</div>
      {menuItems.map((item, idx) => (
        <div
          key={idx}
          className={`flex flex-col items-center gap-1 font-sixe:14 p-1 rounded-md mb-2 cursor-pointer ${
            idx === 0 ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"
          }`}
        >
          {item.icon}
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
