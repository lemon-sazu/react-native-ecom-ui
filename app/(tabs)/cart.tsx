import React from "react";
import { StyleSheet, Text, View } from "react-native";

const cart = () => {
  return (
    <View style={Styles.container}>
      <Text>cart</Text>
    </View>
  );
};

export default cart;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
