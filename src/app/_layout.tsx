import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feed",
          tabBarIcon: ({ color }) => (
            <Ionicons name="list" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="performance"
        options={{
          title: "Performance",
          tabBarIcon: ({ color }) => (
            <Ionicons name="speedometer" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
  name="flexbox"
  options={{
    title: "Flexbox",
    tabBarIcon: ({ color }) => <Ionicons name="albums" size={24} color={color} />,
  }}
/>
    </Tabs>
  );
}
