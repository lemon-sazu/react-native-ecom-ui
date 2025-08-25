import { ProductType } from "@/types/type";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ProductItem from "./ProductItem";

interface ProductListProps {
  products: ProductType[];
}

const ProductList: React.FC<ProductListProps> = ({ products }) => {
  return (
    <View style={Styles.container}>
      <View style={Styles.title_wraper}>
        <Text>For you</Text>
        <TouchableOpacity>
          <Text>See all</Text>
        </TouchableOpacity>
      </View>
      {/* <FlatList
        columnWrapperStyle={{ justifyContent: "space-between" }}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item, index }) => (
          <ProductItem item={item} key={item.id} index={index} />
        )}
      /> */}
      <View style={Styles.product_list}>
        {products.map((item, index) => (
          <View style={Styles.product_item}>
            <ProductItem item={item} key={item.id} index={index} />
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProductList;

const Styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  title_wraper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingTop: 10,
  },
  product_list: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    justifyContent: "space-between",
  },
  product_item: {
    width: "50%",
    marginBottom: 10,
  },
});
