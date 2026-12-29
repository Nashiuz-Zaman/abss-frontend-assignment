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
