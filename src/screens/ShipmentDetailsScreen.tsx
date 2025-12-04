import { StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import { Shipment, ShipmentEvent } from "../types";

type ShipmentDetailsScreenProps = {
  shipment: Shipment;
};

export default function ShipmentDetailsScreen({
  shipment,
}: ShipmentDetailsScreenProps) {
  const renderEvent = ({ item }: { item: ShipmentEvent }) => (
    <View style={styles.event}>
      <Text style={styles.status}>{item.status}</Text>
      <Text style={styles.timestamp}>
        {new Date(item.timestamp).toLocaleString()}
      </Text>
      {item.city && (
        <Text style={styles.location}>
          {item.city}, {item.state}
        </Text>
      )}
      {item.details && <Text style={styles.details}>{item.details}</Text>}
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={styles.h1}>Tracking: {shipment.trackingNumber}</Text>
      <Text style={styles.sub}>Status: {shipment.status}</Text>
      {shipment.expectedDelivery && (
        <Text style={styles.sub}>
          Expected: {new Date(shipment.expectedDelivery).toLocaleString()}
        </Text>
      )}
      <FlatList
        data={shipment.events}
        keyExtractor={(i) => i.id}
        renderItem={renderEvent}
        contentContainerStyle={{ paddingTop: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 18, fontWeight: "700" },
  sub: { marginTop: 6, color: "#333" },
  event: { paddingVertical: 12, borderBottomWidth: 1, borderColor: "#eee" },
  status: { fontWeight: "600" },
  timestamp: { color: "#444" },
  location: { color: "#666" },
  details: { marginTop: 4, color: "#333" },
});
