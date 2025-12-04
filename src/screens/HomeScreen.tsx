// screens/HomeScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import DashboardCard from "../components/DashboardCard";

type HomeScreenProps = {
  welcomeMessage?: string;
  onTrackShipment: () => void; // make required
  onShipmentDetails: () => void; // make required
  onMap: () => void; // make required
};

export default function HomeScreen({
  welcomeMessage,
  onTrackShipment,
  onShipmentDetails,
  onMap,
}: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {welcomeMessage || "UPS Clone Dashboard"}
      </Text>
      <View style={styles.grid}>
        <DashboardCard title="Track Shipment" onPress={onTrackShipment} />
        <DashboardCard title="Shipment Details" onPress={onShipmentDetails} />
        {/* <DashboardCard title="Map" onPress={onMap} /> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    backgroundColor: "#F4F4F4",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
