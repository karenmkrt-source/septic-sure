export function formatInr(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "Price to be announced";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
