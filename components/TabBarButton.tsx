import { Colors } from "@/constants/Colors";
import { TabBarIcon } from "@/constants/TabBarIcon";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  label: React.ReactNode; // instead of string
  routeName: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

const TabBarButton = (props: Props) => {
  const { label, routeName, isFocused, onPress, onLongPress } = props;
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={Styles.button}
    >
      {routeName === "cart" && (
        <View
          style={[
            Styles.badge_wraper,
            { backgroundColor: isFocused ? Colors.primary : Colors.black },
          ]}
        >
          <Text style={Styles.badge}>3</Text>
        </View>
      )}

      {TabBarIcon[routeName as keyof typeof TabBarIcon]({
        color: isFocused ? Colors.primary : Colors.black,
      })}
      <Text style={{ color: isFocused ? Colors.primary : Colors.black }}>
        {label}
      </Text>
    </Pressable>
  );
};

export default TabBarButton;

const Styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  badge_wraper: {
    position: "absolute",
    top: -8,
    right: 20,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  badge: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.white,
  },
});
