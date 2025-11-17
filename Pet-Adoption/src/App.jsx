import './index.css';
import { useEffect, useState, useMemo } from 'react';

import Navbar from './components/Navbar.jsx';
import Sidebar from './components/sidebar.jsx';
import SearchBar from './components/SearchBar.jsx';
import Filters from './components/Filters.jsx';
import FilterTags from './components/FilterTags.jsx';
import PetCard from './components/PetCard.jsx';

import PETS from './data/pets.js';
import useLocalStorage from './hooks/useLocalStorage.js';

export default function App() {
  const [search, setSearch] = useState('');

  const [filters, setFilters] = useState({
    mode: 'adopt',
    type: null,
    gender: null,
    breed: null
  });

  const breeds = [...new Set(PETS.map(p => p.breed))];

  const [favourites, setFavourites] = useLocalStorage('favs', []);
  const [dark, setDark] = useLocalStorage('dark', false);
  const [loading, setLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState("overview");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return PETS.filter(p => {
      if (filters.type && p.type !== filters.type) return false;
      if (filters.gender && p.gender !== filters.gender) return false;
      if (filters.breed && p.breed !== filters.breed) return false;

      if (search && !(`${p.name} ${p.breed}`.toLowerCase().includes(search.toLowerCase())))
        return false;

      return true;
    });
  }, [filters, search]);

  const toggleFav = id => {
    setFavourites(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  const onAdopt = name => {
    console.log('Adopt requested for:', name);
    alert(`Adopt requested for: ${name} (check console)`);
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">

        <Navbar
          onToggleSidebar={() => setSidebarOpen(s => !s)}
          onToggleDark={() => setDark(d => !d)}
          dark={dark}
        />

        <div className="flex">

          {/* Sidebar */}
          <div className={`w-64 p-2 ${sidebarOpen ? '' : 'hidden md:block'}`}>
            <Sidebar
              collapsed={!sidebarOpen}
              active={activeItem}
              onSetActive={setActiveItem}
            />
          </div>

          {/* Main Content */}
          <main className="flex-1 p-4">

            <div className="mb-4">
              <SearchBar value={search} onChange={setSearch} />
            </div>

            <div className="mb-4">
              <Filters filters={filters} setFilters={setFilters} breeds={breeds} />
            </div>

            <div className="mb-4">
              <FilterTags filters={filters} setFilters={setFilters} />
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Available Pets</h2>
                <div className="text-sm text-gray-500">{filtered.length} results</div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-gray-800 rounded-xl p-4 animate-pulse"
                    style={{ height: 280 }}
                  ></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(p => (
                  <PetCard
                    key={p.id}
                    pet={p}
                    favourite={favourites.includes(p.id)}
                    onToggleFav={toggleFav}
                    onAdopt={onAdopt}
                  />
                ))}
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
