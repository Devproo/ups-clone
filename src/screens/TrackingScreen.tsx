import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import TrackingInput from "../components/TrackingInput";
import { fetchTracking } from "../api/tracking";
import { Shipment } from "../types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
// Define the navigation params locally to avoid depending on an export from AppNavigator
type RootStackParamList = {
  Tracking: undefined;
  ShipmentDetails: { shipment: Shipment };
};

type Props = NativeStackScreenProps<RootStackParamList, "Tracking">;

export default function TrackingScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(false);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function search(tracking: string) {
    setError(null);
    setShipment(null);
    setLoading(true);
    try {
      const res = await fetchTracking(tracking);
      setShipment(res);
      navigation.navigate("ShipmentDetails", { shipment: res });
    } catch (err: any) {
      setError(err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <TrackingInput onSearch={search} loading={loading} />
      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}
      {error && <Text style={{ color: "red", padding: 12 }}>{error}</Text>}
      {!shipment && !loading && (
        <View style={{ padding: 12 }}>
          <Text>Enter a tracking number to get started.</Text>
        </View>
      )}
      {/* Optionally show recent searches or suggestions here */}
    </View>
  );
}
