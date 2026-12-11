export interface OrderLineItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface MockOrder {
  id: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  items: OrderLineItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

let nextId = 1;
let orders: MockOrder[] = [];

export function saveOrder(input: {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  city: string;
  items: OrderLineItem[];
  totalAmount: number;
}): MockOrder {
  const order: MockOrder = {
    id: nextId++,
    ...input,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  orders = [order, ...orders];
  return order;
}

export function getOrders(): MockOrder[] {
  return orders;
}

let emails: string[] = [];

export function subscribeEmail(email: string): 'ok' | 'duplicate' {
  const normalized = email.trim().toLowerCase();
  if (emails.includes(normalized)) return 'duplicate';
  emails.push(normalized);
  return 'ok';
}
