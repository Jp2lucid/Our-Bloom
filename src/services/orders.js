import { supabase } from "../supabaseClient.js";

// Keep the saved list short so it fits in the user's account metadata.
const MAX_ORDERS = 20;

function cacheKey(userId) {
  return "our-blooms-orders-" + userId;
}

// Store only the fields the history needs to show.
export function compactOrder(order) {
  return {
    orderNumber: order.orderNumber,
    placedAt: order.placedAt,
    items: (order.items || []).map((item) => ({
      id: item.name,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    })),
    itemCount: order.itemCount,
    total: order.total,
  };
}

function readCache(userId) {
  try {
    const saved = localStorage.getItem(cacheKey(userId));
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCache(userId, orders) {
  localStorage.setItem(cacheKey(userId), JSON.stringify(orders));
}

// Newest first. The same order number is kept only once.
function mergeOrders(first, second) {
  const byNumber = new Map();
  for (const order of [...first, ...second]) {
    if (order && order.orderNumber) byNumber.set(order.orderNumber, order);
  }
  return [...byNumber.values()]
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt))
    .slice(0, MAX_ORDERS);
}

// Save on this browser right away, then copy the list onto the signed-in account.
export async function saveOrderForUser(user, order) {
  const compact = compactOrder(order);
  const current = mergeOrders(readCache(user.id), user.user_metadata?.orders || []);
  const next = mergeOrders([compact], current);
  writeCache(user.id, next);

  const { error } = await supabase.auth.updateUser({
    data: { orders: next },
  });
  return { orders: next, error };
}

// Read the account first, and keep the browser copy in sync.
export async function loadOrdersForUser(user) {
  const cached = readCache(user.id);
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) return mergeOrders(cached, user.user_metadata?.orders || []);

  const remote = data.user.user_metadata?.orders;
  const merged = mergeOrders(cached, Array.isArray(remote) ? remote : []);
  writeCache(user.id, merged);
  return merged;
}
