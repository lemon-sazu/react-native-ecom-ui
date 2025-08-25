import { Colors } from "@/constants/Colors";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useEffect, useState } from "react";
import { LayoutChangeEvent, Platform, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import TabBarButton from "./TabBarButton";

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const [diamentions, setDiamentions] = useState({
    width: 0,
    height: 0,
  });
  const buttonWidth = diamentions.width / state.routes.length;

  const onTabBarLayout = (event: LayoutChangeEvent) => {
    setDiamentions({
      width: event.nativeEvent.layout.width,
      height: event.nativeEvent.layout.height,
    });
  };
  const tabPositionX = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: tabPositionX.value }],
    };
  });

  useEffect(() => {
    tabPositionX.value = withTiming(buttonWidth * state.index, {
      duration: 300,
    });
  }, [state.index]);

  return (
    <View onLayout={onTabBarLayout} style={styles.container}>
      <Animated.View
        style={[animatedStyle, styles.top_line, { width: buttonWidth / 2 }]}
      />
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TabBarButton
            key={route.key}
            label={label as string}
            routeName={route.name}
            onPress={onPress}
            onLongPress={onLongPress}
            isFocused={isFocused}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 40 : 20,
  },
  top_line: {
    position: "absolute",
    top: 0,
    left: 20,
    height: 2,
    backgroundColor: Colors.primary,
  },
});
