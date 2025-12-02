import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>UPS Clone Dashboard</Text>
      <View style={styles.grid}>
        <DashboardCard
          title="Track Shipment"
          onPress={() => navigation.navigate("Tracking")}
        />
        <DashboardCard
          title="Shipment Details"
          onPress={() =>
            navigation.navigate("ShipmentDetails", {
              shipment: {
                trackingNumber: "12345",
                status: "In Transit",
                expectedDelivery: new Date().toISOString(),
                events: [],
              },
            })
          }
        />
        <DashboardCard
          title="Map"
          onPress={() =>
            navigation.navigate("Map", { latitude: 30, longitude: 30 })
          }
        />
      </View>
    </View>
  );
}

function DashboardCard({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.cardTitle}>{title}</Text>
    </TouchableOpacity>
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
  card: {
    width: "48%",
    height: 120,
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
    textAlign: "center",
  },
});
