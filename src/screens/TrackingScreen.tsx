import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import TrackingInput from "../components/TrackingInput";

import { Shipment } from "../types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import BarcodeScanner from "../components/BarcodeScanner";
import { registerForPushNotificationsAsync } from "../api/notifications";
import { fetchShipment } from "../api/tracking";
import { saveFavoriteShipment } from "../api/favorites";

type RootStackParamList = {
  Tracking: undefined;
  ShipmentDetails: { shipment: Shipment };
};

type Props = NativeStackScreenProps<RootStackParamList, "Tracking">;

export default function TrackingScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [scannerOpen, setScannerOpen] = useState(false);
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);

  // 🔔 Register push notifications on mount
  useEffect(() => {
    (async () => {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token || null);
    })();
  }, []);

  async function search(tracking: string) {
    setError(null);
    setShipment(null);
    setLoading(true);

    try {
      const res = await fetchShipment(tracking); // includes offline fallback
      if (!res) {
        setError("No cached shipment available");
        return;
      }

      setShipment(res);
      navigation.navigate("ShipmentDetails", { shipment: res });
    } catch (err: any) {
      setError(err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  // ❤️ Save as favorite
  async function addToFavorites() {
    if (!shipment) return;
    try {
      const userId = "demoUser"; // Replace with auth context later
      await saveFavoriteShipment(userId, shipment);
      alert("Saved to favorites!");
    } catch (e) {
      alert("Failed to save favorite.");
    }
  }

  // 📷 When barcode scanner returns data
  function onScanned(code: string) {
    setScannerOpen(false);
    search(code);
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Barcode scanner full-screen overlay */}
      {scannerOpen && (
        <View style={{ flex: 1 }}>
          <BarcodeScanner onScan={onScanned} />
          <TouchableOpacity
            style={styles.closeScannerBtn}
            onPress={() => setScannerOpen(false)}
          >
            <Text style={{ color: "#fff" }}>Close</Text>
          </TouchableOpacity>
        </View>
      )}

      {!scannerOpen && (
        <>
          <TrackingInput onSearch={search} loading={loading} />

          {/* 📷 Barcode button */}
          <TouchableOpacity
            style={styles.scanBtn}
            onPress={() => setScannerOpen(true)}
          >
            <Text style={styles.scanBtnText}>Scan Barcode</Text>
          </TouchableOpacity>

          {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

          {error && <Text style={styles.error}>{error}</Text>}

          {!shipment && !loading && (
            <View style={{ padding: 12 }}>
              <Text>Enter a tracking number or scan a barcode.</Text>
            </View>
          )}

          {/* ❤️ Add to favorites */}
          {shipment && (
            <TouchableOpacity style={styles.favBtn} onPress={addToFavorites}>
              <Text style={styles.favBtnText}>⭐ Add to Favorites</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scanBtn: {
    backgroundColor: "#333",
    padding: 12,
    marginTop: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  scanBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  favBtn: {
    backgroundColor: "#ffcc00",
    padding: 12,
    marginTop: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  favBtnText: {
    fontWeight: "700",
    fontSize: 16,
  },
  closeScannerBtn: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "black",
    padding: 12,
    borderRadius: 10,
  },
  error: {
    color: "red",
    marginTop: 10,
  },
});
