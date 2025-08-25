import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const Header = () => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[Styles.header_wraper, { paddingTop: insets.top }]}>
      <Text style={Styles.logo}>ShopX</Text>
      <TouchableOpacity
        style={Styles.search_btn}
        onPress={() => {
          router.push("/(tabs)/explore");
        }}
      >
        <Text>Search</Text>
        <Ionicons name="search-outline" size={22} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const Styles = StyleSheet.create({
  header_wraper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: Colors.white,
    gap: 50,
  },
  logo: {
    fontSize: 16,
    fontWeight: "bold",
  },
  search_btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.lightGray,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: "space-between",
  },
});
