import Google from "@/assets/images/google-logo.svg";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
const SocialLogin = () => {
  return (
    <>
      <Animated.View
        style={styles.button_wrapper}
        entering={FadeInDown.delay(500).duration(500)}
      >
        <Link href={"/signup"} asChild>
          <TouchableOpacity style={styles.button}>
            <Ionicons name="mail-outline" size={22} />
            <Text style={styles.buttonText}>Continue With Email</Text>
          </TouchableOpacity>
        </Link>
      </Animated.View>
      <Animated.View
        style={styles.button_wrapper}
        entering={FadeInDown.delay(700).duration(500)}
      >
        <Link href={"/signin"} asChild>
          <TouchableOpacity style={styles.button}>
            <Google width={22} height={22} />
            <Text style={styles.buttonText}>Continue With Google</Text>
          </TouchableOpacity>
        </Link>
      </Animated.View>
      <Animated.View
        style={styles.button_wrapper}
        entering={FadeInDown.delay(1100).duration(500)}
      >
        <Link href={"/signin"} asChild>
          <TouchableOpacity style={styles.button}>
            <Ionicons name="logo-apple" size={22} />
            <Text style={styles.buttonText}>Continue With Apple</Text>
          </TouchableOpacity>
        </Link>
      </Animated.View>
    </>
  );
};

export default SocialLogin;

const styles = StyleSheet.create({
  button_wrapper: {
    width: "100%",
  },
  button: {
    borderColor: Colors.black,
    color: Colors.black,
    borderWidth: 1,
    height: 50,
    borderRadius: 50,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
    gap: 5,
    fontWeight: "bold",
    marginBottom: 10,
  },
  buttonText: {
    color: Colors.black,
    fontSize: 16,
    fontWeight: "bold",
  },
});
