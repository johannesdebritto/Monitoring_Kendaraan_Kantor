"use client";

import EnablePushButton from "./EnablePushButton";
import { UserRole } from "../hooks/useAuth";

interface TopHeaderProps {
  userId: string;
  email: string;
  role: UserRole;
  onOpenProfile: () => void;
  onLogout: () => void;
}

export default function TopHeader({
  userId,
  email,
  role,
  onOpenProfile,
  onLogout,
}: TopHeaderProps) {
  const isAtasan = role === "atasan";

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2">
      <button
        type="button"
        onClick={onOpenProfile}
        className="flex items-center gap-2.5 bg-slate-50 hover:bg-blue-50/70 active:scale-[0.99] border border-slate-200 hover:border-blue-300 pl-2 pr-3 py-1.5 rounded-2xl transition text-left min-w-0"
      >
        <span className="h-7 w-7 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-700 text-white flex items-center justify-center text-xs font-extrabold shrink-0">
          {email[0].toUpperCase()}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-900 truncate max-w-[130px] sm:max-w-[200px]">
              {email}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full font-extrabold uppercase text-[9px] shrink-0 ${
                isAtasan
                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                  : "bg-blue-100 text-blue-800 border border-blue-300"
              }`}
            >
              {role}
            </span>
          </div>
          <p className="text-[10px] font-medium text-slate-500">
            Ketuk untuk profil & ganti password
          </p>
        </div>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="w-3.5 h-3.5 text-slate-400 shrink-0"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="flex items-center gap-2 shrink-0">
        {isAtasan && role && <EnablePushButton userId={userId} role={role} />}
        <button
          type="button"
          onClick={onLogout}
          className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition shrink-0"
        >
          Keluar
        </button>
      </div>
    </header>
  );
}