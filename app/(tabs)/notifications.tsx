import React from "react";
import { StyleSheet, Text, View } from "react-native";

const notifications = () => {
  return (
    <View style={Styles.container}>
      <Text>notifications</Text>
    </View>
  );
};

export default notifications;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
