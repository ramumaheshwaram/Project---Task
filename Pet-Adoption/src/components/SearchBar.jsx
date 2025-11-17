import React from 'react';
export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-full">
        <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search by pet name..." className="w-full border dark:border-gray-700 rounded p-2 pl-10" />
        <span className="absolute left-3 top-2 text-gray-400">🔍</span>
      </div>
    </div>
  );
}