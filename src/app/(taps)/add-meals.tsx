import { View , Text } from "react-native";
import { globalstyle } from "@/styles/global";

export default function AddMealsScreen(){
    return (
        <View style={globalstyle.container}>
            <Text style={globalstyle.title}>Add Meal</Text>
        </View>
    );
}