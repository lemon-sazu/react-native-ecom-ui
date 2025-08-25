import AuthFooterLink from "@/components/AuthFooterLink";
import InputField from "@/components/InputField";
import SocialLogin from "@/components/SocialLogin";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const signup = () => {
  return (
    <>
      <Stack.Screen
        name="signup"
        options={{
          title: "Sign Up",
          headerTitleAlign: "center",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color="black" />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Create New Account</Text>
        <InputField
          placeholder="Email Address"
          placeholderTextColor={Colors.gray}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <InputField
          placeholder="Password"
          placeholderTextColor={Colors.gray}
          secureTextEntry={true}
        />
        <InputField
          placeholder="Confirm Password"
          placeholderTextColor={Colors.gray}
          secureTextEntry={true}
        />
        <TouchableOpacity style={styles.button}>
          <Text style={{ color: Colors.white, textAlign: "center" }}>
            Create Account
          </Text>
        </TouchableOpacity>
        <AuthFooterLink
          message="Already have an account?"
          linkText="Sign In"
          href="/signin"
        />
        <View style={styles.divider} />
        <SocialLogin />
      </View>
    </>
  );
};

export default signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: "100%",
  },
  divider: {
    width: "30%",
    height: 1,
    backgroundColor: Colors.gray,
    marginVertical: 30,
  },
});
