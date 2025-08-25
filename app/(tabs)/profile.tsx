import React from "react";
import { StyleSheet, Text, View } from "react-native";

const profile = () => {
  return (
    <View style={Styles.container}>
      <Text>profile</Text>
    </View>
  );
};

export default profile;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
