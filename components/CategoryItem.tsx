import { CategoryType, ProductType } from "@/types/type";
import React from "react";
import {  Image, StyleSheet, Text, View } from "react-native";

type Props = {
  item: CategoryType;
};

const CategoryItem = ({ item }: Props) => {
  return (
    <View style={Styles.container}>
      <Image source={{ uri: item.image }} style={Styles.image} />
      <Text style={Styles.title}>{item.name}</Text>
    </View>
  );
};

export default CategoryItem;

const Styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    marginBottom: 10,
    backgroundColor: "lightgray",
    resizeMode: "cover",
    padding: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: 1.1,
  },
});
