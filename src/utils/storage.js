export const storageKeys = {
  users: 'restaurant_pos_users',
  session: 'restaurant_pos_session',
  restaurant: 'restaurant_pos_restaurant',
  items: 'restaurant_pos_items',
  orders: 'restaurant_pos_orders',
  theme: 'restaurant_pos_theme',
};

export function readStorage(key, fallbackValue) {
  if (typeof window === 'undefined') {
    return fallbackValue;
  }

  const rawValue = window.localStorage.getItem(key);

  if (!rawValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(rawValue);
  } catch (_error) {
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function clearStorage(key) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(key);
}

export function generateId(prefix = 'id') {
  const fallback = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const uniquePart = window.crypto?.randomUUID?.() ?? fallback;

  return `${prefix}_${uniquePart}`;
}
