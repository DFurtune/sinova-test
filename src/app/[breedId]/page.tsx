import { fetchBreedDetails, fetchBreedImages } from '@/app/lib/api';
import Image from 'next/image';

export default async function BreedPage({
    params,
    searchParams,
}: {
    params: { breedId: string };
    searchParams: { type: 'dog' | 'cat' };
}) {
    const type = searchParams.type;
    const breed = await fetchBreedDetails(type, params.breedId);
    const images = await fetchBreedImages(type, params.breedId, 10);

    return (
        <div className="container mx-auto p-4 sm:p-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">{breed.name}</h1>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <p className="text-gray-600 mb-4">
                    {breed.description || 'No description available'}
                </p>
                <p className="text-gray-600 mb-4">
                    <span className="font-semibold">Temperament:</span>{' '}
                    {breed.temperament || 'N/A'}
                </p>
                <p className="text-gray-600 mb-4">
                    <span className="font-semibold">Life Span:</span>{' '}
                    {breed.life_span || 'N/A'}
                </p>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Image Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {images && images.length > 0 ? (
                    images.map((img, index) => (
                        img.url && (
                            <div
                                key={index}
                                className="relative overflow-hidden rounded-lg shadow-md transform hover:scale-105 transition-transform duration-200"
                            >
                                <Image
                                    src={img.url}
                                    alt={`${breed.name} ${index + 1}`}
                                    width={300}
                                    height={200}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        )
                    ))
                ) : (
                    <p className="text-gray-500 text-center">No images available</p>
                )}
            </div>
        </div>
    );
}