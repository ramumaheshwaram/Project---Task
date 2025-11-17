import React from 'react';
export default function FilterTags({ filters, setFilters }) {
  const tags = [];
  if (filters.mode) tags.push({ key: 'mode', label: filters.mode });
  if (filters.type) tags.push({ key: 'type', label: filters.type });
  if (filters.gender) tags.push({ key: 'gender', label: filters.gender });
  if (filters.breed) tags.push({ key: 'breed', label: filters.breed });


  if (!tags.length) return null;
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {tags.map(t => (
        <div key={t.key} className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
          <span className="text-sm">{t.label}</span>
          <button onClick={() => setFilters(prev => ({ ...prev, [t.key]: null }))} className="text-xs">✕</button>
        </div>
      ))}
      <button onClick={() => setFilters({ mode: 'adopt', type: null, gender: null, breed: null })} className="ml-2 text-sm underline">Clear All</button>
    </div>
  );
}
