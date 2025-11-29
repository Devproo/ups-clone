import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TrackingScreen from "../screens/TrackingScreen";

import { Shipment } from "../types";
import ShipmentDetailScreen from "../screens/ShipmentDetailScreen";

export type RootStackParamList = {
  Tracking: undefined;
  ShipmentDetails: { shipment: Shipment };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Tracking">
        <Stack.Screen
          name="Tracking"
          component={TrackingScreen}
          options={{ title: "Track a Package" }}
        />
        <Stack.Screen
          name="ShipmentDetails"
          component={ShipmentDetailScreen}
          options={{ title: "Shipment Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
