import React from 'react';
export default function Sidebar({ collapsed, active, onSetActive }) {
  const items = [
    { key: 'overview', label: 'Overview', icon: '🏠' },
    { key: 'my-post', label: 'My Post', icon: '📤' },
    { key: 'favourites', label: 'Favourites', icon: '❤️' },
    { key: 'adopt', label: 'Adopt', icon: '🐶' },
    { key: 'rehome', label: 'Rehome', icon: '🔁' },
    { key: 'message', label: 'Message', icon: '💬' },
  ];
  return (
    <aside className={`bg-white dark:bg-gray-900 border-r dark:border-gray-700 p-4 ${collapsed ? 'hidden md:block' : 'block'}`}>
      <ul className="space-y-2">
        {items.map(it => (
          <li key={it.key}>
            <button
              onClick={() => onSetActive(it.key)}
              className={`flex items-center gap-3 w-full p-2 rounded ${active === it.key ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 font-semibold' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
              <span>{it.icon}</span>
              <span className="hidden md:inline">{it.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}