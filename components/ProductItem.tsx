import { Colors } from "@/constants/Colors";
import { ProductType } from "@/types/type";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

type Props = {
  item: ProductType;
  index: number;
};
const width = Dimensions.get("window").width - 40;

const ProductItem = ({ item, index }: Props) => {
  return (
    <Animated.View
      style={Styles.container}
      entering={FadeInDown.delay(300 + index * 100).duration(500)}
    >
      <Image source={{ uri: item.image }} style={Styles.image} />
      <TouchableOpacity style={Styles.favorite}>
        <Ionicons name="heart-outline" size={22} color="black" />
      </TouchableOpacity>
      <View style={Styles.price_wraper}>
        <Text style={Styles.price}>${item.price}</Text>
        <View style={Styles.ratting_wraper}>
          <Ionicons name="star" size={20} color={"#D4AF37"} />
          <Text>{item.rating.rate}</Text>
        </View>
      </View>
      <Text style={Styles.title}>{item.title}</Text>
    </Animated.View>
  );
};

export default ProductItem;

const Styles = StyleSheet.create({
  container: {
    width: width / 2 - 20,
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
  favorite: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "white",
    padding: 5,
    borderRadius: 50,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: 1.1,
  },
  price_wraper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.primary,
  },
  ratting_wraper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
