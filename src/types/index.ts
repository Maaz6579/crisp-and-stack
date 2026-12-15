export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: "single" | "multiple";
  required?: boolean;
  min?: number;
  max?: number;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: "burgers" | "chicken" | "fries" | "shakes" | "dips";
  description: string;
  price: number;
  calories?: number;
  badge?: string;
  spiceLevel?: 0 | 1 | 2 | 3; // 0=none, 1=mild, 2=hot, 3=inferno
  isSignature?: boolean;
  image: string;
  customizationGroups?: CustomizationGroup[];
}

export interface CartItem {
  cartItemId: string; // unique cart instance id
  item: MenuItem;
  quantity: number;
  selectedOptions: Record<string, string[]>; // groupId -> optionIds
  specialInstructions?: string;
  totalItemPrice: number;
}

export interface OrderState {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  total: number;
  orderType: "pickup" | "delivery";
  status: "received" | "smashing" | "crisping" | "bagged" | "ready";
  estimatedMinutes: number;
  orderTime: string;
}
