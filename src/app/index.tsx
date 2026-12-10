import HomeHeader from "@/components/HomeHeader";
import { globalstyle } from "@/styles/global";
import { Text, ScrollView } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView style={globalstyle.container}>
      <Text style={globalstyle.title}>Abrisham</Text>
      <HomeHeader />
      <Link href="/meals" style={{ fontSize: 18, color: '#007bff'}}>
      Go to meals
      </Link>
    </ScrollView>
  );
}
