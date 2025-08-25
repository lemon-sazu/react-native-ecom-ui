import { ProductType } from "@/types/type";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ProductItem from "./ProductItem";

interface ProductListProps {
  products: ProductType[];
}

const FlashSale: React.FC<ProductListProps> = ({ products }) => {
  return (
    <View style={Styles.container}>
      <View style={Styles.title_wraper}>
        <Text>For you</Text>
        <TouchableOpacity>
          <Text>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ columnGap: 10 }}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <ProductItem item={item} key={item.id} index={index} />
        )}
      />
    </View>
  );
};

export default FlashSale;

const Styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },
  title_wraper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingTop: 10,
  },
});
