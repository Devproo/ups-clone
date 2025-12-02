import { BarCodeScanner } from "expo-barcode-scanner";
import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";

export default function BarcodeScanner({
  onScan,
}: {
  onScan: (data: string) => void;
}) {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  if (!hasPermission) return <Text>No access to camera</Text>;

  return (
    <BarCodeScanner
      style={{ flex: 1 }}
      onBarCodeScanned={(result) => onScan(result.data)}
    />
  );
}
