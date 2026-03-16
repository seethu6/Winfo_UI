import { User, LogOut } from "lucide-react";

interface HeaderProps {
  onLogout?: () => void;
}

export function Header({ onLogout }: HeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      {/* Left Logo - Winfo Agents */}
      <div className="flex items-center gap-2">
        <WinfoAgentsLogo />
      </div>

      {/* Right - Winfo Solutions + User Icon + Logout */}
      <div className="flex items-center gap-4">
        <WinfoSolutionsLogo />
        <button className="p-1.5 rounded-full hover:bg-gray-100 transition-colors">
          <User className="w-5 h-5 text-gray-500" />
        </button>
        {onLogout && (
          <button
            onClick={onLogout}
            title="Logout"
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-5 h-5 text-gray-500" />
          </button>
        )}
      </div>
    </header>
  );
}

function WinfoAgentsLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* Circular icon */}
      <div className="relative w-9 h-9">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="20" cy="20" r="18" stroke="#2563EB" strokeWidth="2.5" fill="white" />
          <circle cx="20" cy="20" r="10" stroke="#0EA5E9" strokeWidth="2" fill="none" />
          <path d="M20 8 C14 8, 9 13, 9 20" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M20 32 C26 32, 31 27, 31 20" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-[#1e3a5f] font-bold tracking-wide" style={{ fontSize: "15px" }}>winfo</span>
        <span className="text-gray-500 text-xs tracking-widest uppercase">Agents</span>
      </div>
    </div>
  );
}

function WinfoSolutionsLogo() {
  return (
    <div className="flex items-center gap-2">
      {/* Circular icon */}
      <div className="relative w-7 h-7">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="20" cy="20" r="18" fill="#1e3a5f" />
          <text x="20" y="25" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">W</text>
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-[#1e3a5f] font-bold tracking-wide" style={{ fontSize: "14px" }}>winfo</span>
        <span className="text-gray-500 text-xs tracking-widest uppercase">Solutions</span>
      </div>
    </div>
  );
}
