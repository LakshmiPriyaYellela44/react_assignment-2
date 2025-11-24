export function getStatus(item) {
  if (item.quantityLeft <= 0) return "over";
  const ratio = item.quantityLeft / item.quantityTotal;
  if (ratio <= 0.2) return "low";
  return "available";
}
