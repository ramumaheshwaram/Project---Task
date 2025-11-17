import React, { useState } from 'react';
export default function Navbar({ onToggleSidebar, onToggleDark, dark }) {
  const [openProfile, setOpenProfile] = useState(false);
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2" onClick={onToggleSidebar} aria-label="toggle sidebar">☰</button>
        <div className="font-bold text-lg">PetAdopt</div>
        <nav className="hidden md:flex gap-4 ml-6 text-sm">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">About Us</a>
          <a href="#" className="hover:underline">Contact</a>
        </nav>
      </div>


      <div className="flex items-center gap-3">
        <button onClick={onToggleDark} className="p-2 rounded">{dark ? '🌙' : '☀️'}</button>
        <div className="relative">
          <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-800" onClick={() => setOpenProfile(s => !s)}>👤</button>
          {openProfile && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow rounded p-3 text-sm border dark:border-gray-700 z-50">
              <div className="font-semibold">Ram Maheshwaram</div>
              <div className="text-xs text-gray-500">ram@example.com</div>
              <div className="mt-2">
                <button className="text-sm underline">View profile</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}