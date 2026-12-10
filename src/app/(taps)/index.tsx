import HomeHeader from "@/components/HomeHeader";
import { globalstyle } from "@/styles/global";
import { Text, ScrollView } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView style={globalstyle.container}>
      <Text style={globalstyle.title}>Abrisham</Text>
      <HomeHeader />
    </ScrollView>
  );
}
