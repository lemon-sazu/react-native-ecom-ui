import Categories from "@/components/CategoryList";
import FlashSale from "@/components/FlashSale";
import Header from "@/components/Header";
import ProductList from "@/components/ProductList";
import { CategoryType, ProductType } from "@/types/type";
import axios from "axios";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView } from "react-native";

const index = () => {
  const [products, setProducts] = React.useState<ProductType[]>([]);
  const [saleProducts, setSaleProducts] = React.useState<ProductType[]>([]);
  const [categories, setCategories] = React.useState<CategoryType[]>([]);
  const [loading, setLoading] = React.useState(true);
  useEffect(() => {
    getProducts();
    getCategories();
    getSaleProducts();
  }, []);
  const getProducts = async () => {
    const URL = "https://fakestoreapi.com/products";
    const response = await axios.get(URL);
    setProducts(response.data);
    setLoading(false);
  };
  const getCategories = async () => {
    const URL = "http://localhost:3000/categories";
    const response = await axios.get(URL);
    setCategories(response.data);
    setLoading(false);
  };
  const getSaleProducts = async () => {
    const URL = "https://fakestoreapi.com/products?limit=5";
    const response = await axios.get(URL);
    setSaleProducts(response.data);
    setLoading(false);
  };
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          header: () => <Header />,
        }}
      />
      <ScrollView>
        <Categories categories={categories} />
        <FlashSale products={products} />
        <ProductList products={products} />
      </ScrollView>
    </>
  );
};

export default index;
