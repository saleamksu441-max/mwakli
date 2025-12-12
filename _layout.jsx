import { Tabs } from "expo-router";
import {
  Home,
  Bell,
  FileText,
  Settings,
  Bot,
  Calendar,
} from "lucide-react-native";
import { useLanguage } from "@/utils/language";

export default function TabLayout() {
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderColor: "#E5E7EB",
          paddingTop: 4,
        },
        tabBarActiveTintColor: "#059669",
        tabBarInactiveTintColor: "#6B7280",
        tabBarLabelStyle: {
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t("home"),
          tabBarIcon: ({ color }) => <Home color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="ai-agent"
        options={{
          title: "الوكيل",
          tabBarIcon: ({ color }) => <Bot color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="activity-timeline"
        options={{
          title: "التايملاين",
          tabBarIcon: ({ color }) => <Calendar color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: t("alerts"),
          tabBarIcon: ({ color }) => <Bell color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t("settings"),
          tabBarIcon: ({ color }) => <Settings color={color} size={22} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="delegation-setup"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="delegation-intro"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="delegation-dashboard"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
