export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(price);
};

export const formatDate = (date: Date | string): string => {
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatCondition = (condition: string): string => {
  const conditions: Record<string, string> = {
    'new': 'New',
    'like-new': 'Like New',
    'good': 'Good',
    'fair': 'Fair',
    'vintage': 'Vintage',
  };
  return conditions[condition] || condition;
};

export const formatCategory = (category: string): string => {
  const categories: Record<string, string> = {
    'toys': 'Toys',
    'clothing': 'Clothing',
    'collectibles': 'Collectibles',
    'rare-finds': 'Rare Finds',
  };
  return categories[category] || category;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}; 