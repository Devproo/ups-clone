import { doc, setDoc, getDocs, collection } from "firebase/firestore";
import { db } from "../firebase";
import { Shipment } from "../types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const key = "favorite_shipments";

export async function saveFavoriteShipment(userId: string, shipment: Shipment) {
  const data = await AsyncStorage.getItem(`${key}_${userId}`);
  const list: Shipment[] = data ? JSON.parse(data) : [];

  const exists = list.some((s) => s.trackingNumber === shipment.trackingNumber);
  if (!exists) list.push(shipment);
  await AsyncStorage.setItem(`${key}_${userId}`, JSON.stringify(list));
}

export async function getFavoriteShipments(
  userId: string
): Promise<Shipment[]> {
  const data = await AsyncStorage.getItem(`${key}_${userId}`);
  return data ? JSON.parse(data) : [];
}

export async function removeFavoriteShipments(
  userId: string,
  trackingNumber: string
) {
  const data = await AsyncStorage.getItem(`${key}_${userId}`);
  const list: Shipment[] = data ? JSON.parse(data) : [];
  const filtered = list.filter((e) => e.trackingNumber !== trackingNumber);
  await AsyncStorage.setItem(`${key}_${userId}`, JSON.stringify(filtered));
}
