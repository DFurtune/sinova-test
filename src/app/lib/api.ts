interface RawBreed {
  id: string | number;
  name: string;
  description?: string;
  temperament?: string;
  life_span?: string;
  reference_image_id?: string;
}

interface RawImage {
  url: string;
}

export interface Breed extends RawBreed {
  type: "dog" | "cat";
  image?: { url: string };
}

export interface BreedImage {
  url: string;
}

async function fetchImageById(
  type: "dog" | "cat",
  imageId: string
): Promise<{ url: string } | undefined> {
  const baseUrl =
    type === "dog"
      ? "https://api.thedogapi.com/v1"
      : "https://api.thecatapi.com/v1";
  try {
    const response = await fetch(`${baseUrl}/images/${imageId}`);
    if (!response.ok) return undefined;
    const image: RawImage = await response.json();
    return { url: image.url };
  } catch {
    return undefined;
  }
}

export async function fetchBreeds(type: "dog" | "cat"): Promise<Breed[]> {
  const baseUrl =
    type === "dog"
      ? "https://api.thedogapi.com/v1"
      : "https://api.thecatapi.com/v1";
  const response = await fetch(`${baseUrl}/breeds`);
  if (!response.ok) throw new Error(`Failed to fetch ${type} breeds`);
  const breeds: RawBreed[] = await response.json();

  const breedsWithImages = await Promise.all(
    breeds.map(async (breed) => {
      let image: { url: string } | undefined = undefined;
      if (breed.reference_image_id) {
        image = await fetchImageById(type, breed.reference_image_id);
      }
      return { ...breed, type, image };
    })
  );

  return breedsWithImages;
}

export async function fetchRandomBreeds(
  type: "dog" | "cat",
  count: number = 5
): Promise<Breed[]> {
  const allBreeds = await fetchBreeds(type);
  const shuffled = allBreeds.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export async function fetchBreedDetails(
  type: "dog" | "cat",
  id: string | number
): Promise<Breed> {
  const baseUrl =
    type === "dog"
      ? "https://api.thedogapi.com/v1"
      : "https://api.thecatapi.com/v1";
  const response = await fetch(`${baseUrl}/breeds/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch ${type} breed details`);
  const breed: RawBreed = await response.json();
  let image: { url: string } | undefined = undefined;
  if (breed.reference_image_id) {
    image = await fetchImageById(type, breed.reference_image_id);
  }
  return { ...breed, type, image };
}

export async function fetchBreedImages(
  type: "dog" | "cat",
  id: string | number,
  limit: number = 10
): Promise<BreedImage[]> {
  const baseUrl =
    type === "dog"
      ? "https://api.thedogapi.com/v1"
      : "https://api.thecatapi.com/v1";
  const response = await fetch(
    `${baseUrl}/images/search?breed_ids=${id}&limit=${limit}`
  );
  if (!response.ok) throw new Error(`Failed to fetch ${type} breed images`);
  const images: RawImage[] = await response.json();
  return images.map((img) => ({ url: img.url }));
}
