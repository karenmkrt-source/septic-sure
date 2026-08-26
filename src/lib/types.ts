export type CartItem = {
  slug: string;
  name: string;
  image: string;
  unitPrice: number | null;
  quantity: number;
  netQuantity: string;
};

export type FormStatus = "idle" | "submitting" | "success" | "error";
