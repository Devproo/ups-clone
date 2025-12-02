import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import TrackingScreen from "../screens/TrackingScreen";
import ShipmentDetailScreen from "../screens/ShipmentDetailsScreen";
import MapScreen from "../screens/MapScreen"; // import if you have it

import { RootStackParamList } from "../types"; // or define in this file
import { Platform } from "react-native";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Tracking" component={TrackingScreen} />
        <Stack.Screen
          name="ShipmentDetails"
          component={ShipmentDetailScreen}
          options={{ title: "Shipment Getails" }}
        />
        {/* {Platform.OS !== "web" && (
          <Stack.Screen name="Map" component={MapScreen} />
        )} */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
