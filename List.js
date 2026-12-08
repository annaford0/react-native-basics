import React from "react";
import { FlatList, Text } from "react-native";
export default function List({ items }) {
  return (
    <FlatList
      data={items}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => <Text>{item}</Text>}
    />
  );
}
