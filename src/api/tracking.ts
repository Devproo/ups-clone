import { Shipment } from "../types";

function mockShipment(trackingNumber: string): Shipment {
  const now = new Date();
  const mk = (mins: number, status: string, city = "New York") => ({
    id: `${mins}`,
    status,
    city,
    state: "NY",
    country: "USA",
    timestamp: new Date(now.getTime() - mins * 60_000).toISOString(),
    details: `${status} at ${city}`,
  });

  const events = [
    mk(3000, "Shipment information received", "Los Angeles"),
    mk(2400, "Picked up", "Los Angeles"),
    mk(1800, "Departed from facility", "Los Angeles"),
    mk(720, "In transit", "Chicago"),
    mk(60, "Out for delivery", "New York"),
    mk(0, "Delivered", "New York"),
  ];

  return {
    trackingNumber,
    status: "Delivered",
    expectedDelivery: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
    events,
  };
}

// Simulate network latency and errors
export async function fetchTracking(
  trackingNumber: string,
  delay = 600
): Promise<Shipment> {
  if (!trackingNumber || trackingNumber.trim().length < 3) {
    return Promise.reject(new Error("Invalid tracking number"));
  }
  await new Promise((res) => setTimeout(res, delay));
  // For demo, return mock shipment
  return mockShipment(trackingNumber);
}
