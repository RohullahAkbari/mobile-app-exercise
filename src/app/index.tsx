import HomeHeader from "@/components/HomeHeader";
import { globalstyle } from "@/styles/global";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={globalstyle.container}>
      <Text style={globalstyle.title}>Abrisham</Text>
      <HomeHeader />
    </View>
  );
}
