import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <div className="flex justify-end items-center">
      <div className="flex items-center gap-4">
        <Bell className="w-5 h-5 text-gray-500 hover:text-black transition cursor-pointer" />

        <div className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-100 transition cursor-pointer">
          <User className="w-5 h-5" />
          <span className="text-sm">Profile</span>
        </div>
      </div>
    </div>
  );
}