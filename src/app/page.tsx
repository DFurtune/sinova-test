'use client';

import { fetchRandomBreeds } from '@/app/lib/api';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Breed } from '@/app/lib/api';

export default function Home() {
  const [allBreeds, setAllBreeds] = useState<Breed[]>([]);
  const [filteredBreeds, setFilteredBreeds] = useState<Breed[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        const dogs = await fetchRandomBreeds('dog', 100);
        const cats = await fetchRandomBreeds('cat', 100);
        const breeds = [...dogs, ...cats];
        setAllBreeds(breeds);
        setFilteredBreeds(breeds);
      } catch (err) {
        setError('Failed to load breeds');
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    setFilteredBreeds(
      allBreeds.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [search, allBreeds]);

  return (
    <div className="container mx-auto p-4 sm:p-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
        Pet Breed Explorer
      </h1>
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search breeds..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          list="breeds"
          className="w-full max-w-md p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
        />
        <datalist id="breeds">
          {allBreeds.map((breed) => (
            <option key={`${breed.type}-${breed.id}`} value={breed.name} />
          ))}
        </datalist>
      </div>
      {isLoading && <p className="text-center text-gray-500">Loading breeds...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredBreeds.map((breed) => (
            <Link
              key={`${breed.type}-${breed.id}`}
              href={`/${breed.id}?type=${breed.type}`}
              className="transform hover:scale-105 transition-transform duration-200"
            >
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {breed.image?.url ? (
                  <Image
                    src={breed.image.url}
                    alt={breed.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">No image</span>
                  </div>
                )}
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-gray-800">{breed.name}</h2>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}