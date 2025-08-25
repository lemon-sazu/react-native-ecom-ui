import AuthFooterLink from "@/components/AuthFooterLink";
import SocialLogin from "@/components/SocialLogin";
import { Colors } from "@/constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import { Stack } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";

type Props = {};

const WelcomeScreen = (props: Props) => {
  return (
    <>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <ImageBackground
        source={require("../assets/images/ecommerce-splash.jpg")}
        resizeMode="cover"
        style={styles.imageStyle}
      >
        <View style={styles.container}>
          <LinearGradient
            colors={["transparent", "rgba(255, 255, 255, 0.9)", "white"]}
            style={styles.background}
          >
            <View style={styles.wrapper}>
              <Animated.Text
                style={styles.title}
                entering={FadeInRight.delay(500).duration(300).springify()}
              >
                Shop<Text style={styles.highlight}>X</Text>
              </Animated.Text>
              <Animated.Text
                style={styles.description}
                entering={FadeInRight.delay(500).duration(300).springify()}
              >
                One Stop Shop for all your needs.
              </Animated.Text>

              <SocialLogin />

              <AuthFooterLink
                message="Already have an account?"
                linkText="Sign In"
                href="/signin"
              />
            </View>
          </LinearGradient>
        </View>
      </ImageBackground>
    </>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  background: {
    flex: 1,
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "flex-end",
  },
  wrapper: {
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.primary,
    letterSpacing: 2,
    marginBottom: 5,
  },
  highlight: {
    color: "red",
    fontSize: 25,
    fontWeight: "bold",
  },
  description: {
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
    textAlign: "center",
  },
});
