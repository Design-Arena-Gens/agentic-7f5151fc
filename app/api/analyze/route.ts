import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const image = formData.get('image');
  if (!image || !(image instanceof Blob)) {
    return new Response(JSON.stringify({ error: 'Image missing' }), { status: 400 });
  }

  // Mocked AI response with varied dishes
  const items = [
    {
      id: '1',
      originalName: '焼き餃子',
      translatedName: 'Pan-Fried Dumplings',
      description: 'Juicy pork and cabbage filling in a crispy wrapper, served with soy-vinegar dipping sauce.',
      origin: 'Japan/China',
      allergens: ['Gluten', 'Soy'],
      imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '2',
      originalName: 'Paella de Mariscos',
      translatedName: 'Seafood Paella',
      description: 'Saffron rice with mussels, shrimp, and squid, simmered in rich seafood stock.',
      origin: 'Spain',
      allergens: ['Shellfish'],
      imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '3',
      originalName: 'Tiramisu',
      translatedName: 'Tiramisu',
      description: 'Layers of coffee-soaked ladyfingers and mascarpone cream dusted with cocoa.',
      origin: 'Italy',
      allergens: ['Dairy', 'Eggs', 'Gluten'],
      imageUrl: 'https://images.unsplash.com/photo-1601288496920-b6154fe3620b?q=80&w=800&auto=format&fit=crop',
    },
  ];

  return new Response(JSON.stringify({ items }), {
    headers: { 'content-type': 'application/json' },
  });
}
