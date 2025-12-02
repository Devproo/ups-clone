// import { Shipment } from "../types";

import axios from "axios";
import { Shipment } from "../types";
import AsyncStorage from "@react-native-async-storage/async-storage";

// function mockShipment(trackingNumber: string): Shipment {
//   const now = new Date();
//   const mk = (mins: number, status: string, city = "New York") => ({
//     id: `${mins}`,
//     status,
//     city,
//     state: "NY",
//     country: "USA",
//     timestamp: new Date(now.getTime() - mins * 60_000).toISOString(),
//     details: `${status} at ${city}`,
//   });

//   const events = [
//     mk(3000, "Shipment information received", "Los Angeles"),
//     mk(2400, "Picked up", "Los Angeles"),
//     mk(1800, "Departed from facility", "Los Angeles"),
//     mk(720, "In transit", "Chicago"),
//     mk(60, "Out for delivery", "New York"),
//     mk(0, "Delivered", "New York"),
//   ];

//   return {
//     trackingNumber,
//     status: "Delivered",
//     expectedDelivery: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
//     events,
//   };
// }

// // Simulate network latency and errors
// export async function fetchTracking(
//   trackingNumber: string,
//   delay = 600
// ): Promise<Shipment> {
//   if (!trackingNumber || trackingNumber.trim().length < 3) {
//     return Promise.reject(new Error("Invalid tracking number"));
//   }
//   await new Promise((res) => setTimeout(res, delay));
//   // For demo, return mock shipment
//   return mockShipment(trackingNumber);
// }

const UPS_API_BASE = "https://onlinetools.ups.com/track/v1/details";

function toISO(date: string, time: string) {
  if (!date || !time) return null;
  return `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(
    6,
    8
  )}T${time.slice(0, 2)}:${time.slice(2, 4)}:${time.slice(4, 6)}`;
}

export async function fetchUPSTracking(
  trackingNumber: string
): Promise<Shipment> {
  try {
    const res = await axios.get(`${UPS_API_BASE}/${trackingNumber}`, {
      headers: {
        AccessLicenseNumber: process.env.EXPO_PUBLIC_UPS_ACCESS_KEY,
        Username: process.env.EXPO_PUBLIC_UPS_USER,
        Password: process.env.EXPO_PUBLIC_UPS_PASS,
        "Content-Type": "application/json",
      },
    });

    const shipmentData = res.data.trackingResponse.shipment[0];
    const pkg = shipmentData.package[0];

    const activities = pkg.activity ?? [];

    const events = activities.map((act: any, idx: number) => ({
      id: idx.toString(),
      status: act.status?.description ?? "Unknown",
      city: act.activityLocation?.address?.city ?? "",
      state: act.activityLocation?.address?.stateProvince ?? "",
      country: act.activityLocation?.address?.country ?? "",
      timestamp: toISO(act.date, act.time),
      details: `${act.status?.description} at ${act.activityLocation?.address?.city}`,
    }));

    const shipment: Shipment = {
      trackingNumber,
      status: events[0]?.status ?? "Unknown",
      expectedDelivery: pkg.deliveryDate?.date ?? null,
      events,
    };

    return shipment;
  } catch (error) {
    console.error("Error fetching UPS tracking:", error);
    throw new Error(`Failed to fetch tracking for ${trackingNumber}`);
  }
}

export async function cacheShipment(shipment: Shipment) {
  await AsyncStorage.setItem(
    `shipment_${shipment.trackingNumber}`,
    JSON.stringify(shipment)
  );
}

export async function getCachedShipment(
  trackingNumber: string
): Promise<Shipment | null> {
  const data = await AsyncStorage.getItem(`shipment_${trackingNumber}`);
  return data ? (JSON.parse(data) as Shipment) : null;
}

export async function fetchShipment(trackingNumber: string): Promise<Shipment> {
  try {
    const shipment = await fetchUPSTracking(trackingNumber);
    await cacheShipment(shipment);
    return shipment;
  } catch (err) {
    console.warn("Network error, trying cached shipment…", err);
    const cached = await getCachedShipment(trackingNumber);

    if (cached) return cached;

    throw new Error("No internet connection and no cached shipment found");
  }
}
