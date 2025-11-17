import React from 'react';
export default function Filters({ filters, setFilters, breeds }) {
  const toggleType = val => setFilters(prev => ({ ...prev, type: prev.type === val ? null : val }));
  const toggleGender = val => setFilters(prev => ({ ...prev, gender: prev.gender === val ? null : val }));
  const setBreed = val => setFilters(prev => ({ ...prev, breed: val }));


  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm border dark:border-gray-700">
      <div className="flex items-center gap-3 mb-3">
        <button className={`px-3 py-1 rounded ${filters.mode === 'adopt' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`} onClick={() => setFilters(prev => ({ ...prev, mode: 'adopt' }))}>Adopt</button>
        <button className={`px-3 py-1 rounded ${filters.mode === 'rehome' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`} onClick={() => setFilters(prev => ({ ...prev, mode: 'rehome' }))}>Rehome</button>
      </div>


      <div className="mb-2">
        <div className="text-sm font-semibold mb-1">Pet Type</div>
        <div className="flex gap-2">
          {['Dog', 'Cat', 'Rabbit'].map(t => (
            <button key={t} onClick={() => toggleType(t)} className={`px-2 py-1 rounded ${filters.type === t ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`}>{t}</button>
          ))}
        </div>
      </div>


      <div className="mb-2">
        <div className="text-sm font-semibold mb-1">Gender</div>
        <div className="flex gap-2">
          {['Male', 'Female'].map(g => (
            <button key={g} onClick={() => toggleGender(g)} className={`px-2 py-1 rounded ${filters.gender === g ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`}>{g}</button>
          ))}
        </div>
      </div>


      <div className="mb-2">
        <div className="text-sm font-semibold mb-1">Breed</div>
        <select value={filters.breed || ''} onChange={e => setBreed(e.target.value || null)} className="w-full border rounded p-2 bg-white dark:bg-gray-800">
          <option value="">All breeds</option>
          {breeds.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>


      <div className="mt-3">
        <button onClick={() => setFilters({ mode: 'adopt', type: null, gender: null, breed: null })} className="text-sm underline">Clear All</button>
      </div>
    </div>
  );
}