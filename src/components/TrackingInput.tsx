import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

type Props = {
  onSearch: (tracking: string) => void;
  loading?: boolean;
};

export default function TrackingInput({ onSearch, loading }: Props) {
  const [value, setValue] = useState("");

  return (
    <View style={styles.row}>
      <TextInput
        placeholder="Enter tracking number"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        autoCapitalize="characters"
      />
      <Button
        title={loading ? "Searching..." : "Track"}
        onPress={() => onSearch(value.trim())}
        disabled={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    padding: 12,
    alignItems: "center" as const,
  },
  input: { flex: 1, borderWidth: 1, borderRadius: 6, padding: 10 },
});
