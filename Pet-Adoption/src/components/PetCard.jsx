import React from 'react';
export default function PetCard({ pet, favourite, onToggleFav, onAdopt }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition overflow-hidden">
      <div className="relative h-44 overflow-hidden">
        <img src={pet.image} alt={pet.name} className="w-full h-full object-cover transform transition duration-300 hover:scale-105" />
        <button onClick={() => onToggleFav(pet.id)} className={`absolute top-2 right-2 p-2 rounded-full ${favourite ? 'bg-red-100 text-red-600' : 'bg-white dark:bg-gray-700'}`}>{favourite ? '❤️' : '🤍'}</button>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">{pet.tag}</div>
            <div className="font-semibold">{pet.breed} - {pet.name}</div>
          </div>
          <div className="text-sm text-gray-500">{pet.age} • {pet.gender}</div>
        </div>
        <div className="mt-2 text-sm text-gray-500">{pet.location}</div>


        <button onClick={() => onAdopt(pet.name)} className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg">Adopt Now</button>
      </div>
    </div>
  );
}