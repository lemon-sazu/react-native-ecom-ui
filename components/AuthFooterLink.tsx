import { Colors } from "@/constants/Colors";
import { Link, LinkProps } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface AuthFooterLinkProps {
  message: string;
  linkText: string;
  href: LinkProps["href"];
}

const AuthFooterLink = ({ message, linkText, href }: AuthFooterLinkProps) => {
  return (
    <View style={styles.footer}>
      <Text>{message}</Text>
      <Link href={href} asChild>
        <TouchableOpacity>
          <Text style={styles.sign_up}>{linkText}</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

export default AuthFooterLink;

const styles = StyleSheet.create({
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    marginTop: 20,
  },
  sign_up: {
    color: Colors.primary,
    fontSize: 16,
  },
});
