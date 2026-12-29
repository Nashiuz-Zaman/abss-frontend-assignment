export type ShipmentStatus = "Unassigned" | "Out for Delivery" | "Delivered" | "Failed";
export type ShipmentPriority = "Standard" | "Express" | 'Fragile';

export interface ShipmentItem {
  id: number;
  title: string;
  quantity: number;
  price: number;
}

export interface Shipment {
  id: string; 
  trackingId: string;
  recipient: {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
    company: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  items: ShipmentItem[];
  codTotal: number;
  assignedDriverId: string | null;
  routeOrder: number;
  status: ShipmentStatus;
  priority: ShipmentPriority;
  driverNote: string;
}

export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  company: { name: string };
  address: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
}

export interface DummyProduct {
  id: number;
  title: string;
  quantity: number;
  price: number;
}

export interface DummyCart {
  id: number;
  products: DummyProduct[];
  discountedTotal: number;
}

export interface ShipmentState {
  items: Shipment[];
  loading: boolean;
  error: string | null;
}
