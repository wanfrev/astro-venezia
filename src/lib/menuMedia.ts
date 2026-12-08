import { getImage } from 'astro:assets';
import dishBranzino from '@assets/dishes/dish-branzino.jpg';
import type { ShowcaseInitialDish } from '@components/ui/DishShowcasePanel.astro';
import type { MenuCategory, MenuItem, MenuPageData } from '@data/types';

export interface ResolvedDishMedia {
  src: string;
  alt: string;
}

export async function resolveMenuMedia(data: MenuPageData): Promise<{
  mediaMap: Map<string, ResolvedDishMedia>;
  initialDish: ShowcaseInitialDish;
}> {
  const imageCache = new Map<string, string>();
  const resolveUrl = async (asset: NonNullable<MenuItem['image']>) => {
    const cached = imageCache.get(asset.src);
    if (cached) return cached;
    const optimized = await getImage({ src: asset, width: 900, format: 'webp' });
    imageCache.set(asset.src, optimized.src);
    return optimized.src;
  };

  const mediaMap = new Map<string, ResolvedDishMedia>();
  for (const tab of data.tabs) {
    for (const cat of tab.categories) {
      for (const item of cat.items) {
        const asset = item.image ?? cat.fallbackImage ?? dishBranzino;
        const alt = item.imageAlt ?? cat.fallbackImageAlt ?? item.name;
        mediaMap.set(dishMediaKey(tab.id, cat, item), { src: await resolveUrl(asset), alt });
      }
    }
  }

  const firstTab = data.tabs[0];
  const firstCat = firstTab.categories[0];
  const firstDish = firstCat.items[0];
  const firstMedia = mediaMap.get(dishMediaKey(firstTab.id, firstCat, firstDish)) ?? {
    src: '',
    alt: firstDish.name,
  };

  return {
    mediaMap,
    initialDish: {
      name: firstDish.name,
      price: firstDish.price ?? '',
      category: firstCat.title,
      region: firstDish.region ?? firstCat.title,
      story: firstDish.story ?? firstDish.description ?? '',
      pairing: firstDish.pairing ?? '',
      intensity: firstDish.intensity ?? 3,
      imageSrc: firstMedia.src,
      imageAlt: firstMedia.alt,
      tagLabels: (firstDish.tags ?? []).map((t) => data.dietaryLabels[t]),
    },
  };
}

export function dishMediaKey(tabId: string, cat: MenuCategory, item: MenuItem): string {
  return `${tabId}:${cat.title}:${item.name}`;
}
