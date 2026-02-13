export interface Property {
  id: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: 'house' | 'condo' | 'apartment';
  imageUrl: string;
}

export const fetchProperties = (): Promise<Property[]> =>
  new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: '1', address: '123 Main St, Seattle, WA', price: 850000, bedrooms: 3, bathrooms: 2, sqft: 1800, type: 'house', imageUrl: 'https://placehold.co/400x300' },
      { id: '2', address: '456 Pine Ave, Seattle, WA', price: 420000, bedrooms: 2, bathrooms: 1, sqft: 950, type: 'condo', imageUrl: 'https://placehold.co/400x300' },
      { id: '3', address: '789 Oak Blvd, Bellevue, WA', price: 1200000, bedrooms: 4, bathrooms: 3, sqft: 2800, type: 'house', imageUrl: 'https://placehold.co/400x300' },
      { id: '4', address: '321 Elm St, Kirkland, WA', price: 380000, bedrooms: 1, bathrooms: 1, sqft: 650, type: 'apartment', imageUrl: 'https://placehold.co/400x300' },
      { id: '5', address: '654 Cedar Ln, Redmond, WA', price: 675000, bedrooms: 3, bathrooms: 2, sqft: 1600, type: 'house', imageUrl: 'https://placehold.co/400x300' },
      { id: '6', address: '987 Birch Rd, Sammamish, WA', price: 920000, bedrooms: 4, bathrooms: 3, sqft: 2200, type: 'house', imageUrl: 'https://placehold.co/400x300' },
      { id: '7', address: '147 Maple Dr, Issaquah, WA', price: 510000, bedrooms: 2, bathrooms: 2, sqft: 1100, type: 'condo', imageUrl: 'https://placehold.co/400x300' },
      { id: '8', address: '258 Walnut Ave, Renton, WA', price: 295000, bedrooms: 1, bathrooms: 1, sqft: 580, type: 'apartment', imageUrl: 'https://placehold.co/400x300' },
    ]), 800)
  );