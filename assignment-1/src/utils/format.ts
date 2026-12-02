export function formatPrice(rupees: number): string {
  return `₹${rupees.toLocaleString('en-IN')}`;
}

export function formatItemCount(count: number): string {
  return count === 1 ? '1 item' : `${count} items`;
}
