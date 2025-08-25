import { Colors } from "@/constants/Colors";
import React from "react";
import { StyleSheet, TextInput } from "react-native";

type Props = {};

const InputField = (props: React.ComponentProps<typeof TextInput>) => {
  return <TextInput {...props} style={styles.input} />;
};

export default InputField;

const styles = StyleSheet.create({
  input: {
    backgroundColor: Colors.white,
    paddingVertical:12,
    paddingHorizontal:18,
    borderRadius: 8,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
    alignSelf: "stretch",
  },
});
