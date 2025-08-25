import { CategoryType } from "@/types/type";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CategoryTypeListProps {
  categories: CategoryType[];
}

const ProductList: React.FC<CategoryTypeListProps> = ({ categories }) => {
  return (
    <View style={Styles.container}>
      <View style={Styles.title_wraper}>
        <Text>Categories</Text>
        <TouchableOpacity>
          <Text>See all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={Styles.categories}>
            <Image source={{ uri: item.image }} style={Styles.image} />
            <Text style={Styles.title}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default ProductList;

const Styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    marginBottom: 10,
  },
  categories: {
    alignItems: "center",
    marginHorizontal: 8,
  },
  title_wraper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingTop: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
    letterSpacing: 1.1,
  },
});
