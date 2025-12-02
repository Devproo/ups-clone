export type ShipmentEvent = {
  id: string;
  city?: string;
  state?: string;
  status?: string;
  country?: string;
  timestamp: string;
  details?: string;
};
export type Shipment = {
  trackingNumber: string;
  status: string;
  expectedDelivery: string;
  events: ShipmentEvent[];
};

export type RootStackParamList = {
  Home: undefined;
  Tracking: undefined;
  ShipmentDetails: { shipment: Shipment };
  Map: { latitude: number; longitude: number };
};
