import React from "react";
import { Platform, View } from "react-native"; // or <div> if web
import HomeScreen from "../screens/HomeScreen";
import TrackingScreen from "../screens/TrackingScreen";
import ShipmentDetailsScreen from "../screens/ShipmentDetailsScreen";
import MapScreen from "../screens/MapScreen";

import { Shipment } from "../types";

export default function App() {
  const shipment: Shipment = {
    trackingNumber: "123",
    status: "In Transit",
    expectedDelivery: "2025-12-05",
    events: [
      { id: "1", status: "Shipped", city: "New York", timestamp: "2025-12-01" },
      {
        id: "2",
        status: "In Transit",
        city: "Chicago",
        timestamp: "2025-12-03",
      },
    ],
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HomeScreen
        welcomeMessage="Hello, User!"
        onTrackShipment={() => {}}
        onShipmentDetails={() => {}}
        onMap={() => {}}
      />
      <TrackingScreen trackingNumber="123" />
      <ShipmentDetailsScreen shipment={shipment} />
      {/* {Platform.OS !== "web" && <MapScreen latitude={40} longitude={-70} />} */}
    </View>
  );
}
