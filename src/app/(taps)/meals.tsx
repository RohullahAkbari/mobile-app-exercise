import { View , Text} from "react-native";
import { globalstyle } from "@/styles/global";

export default function Meals(){
   return(
         <View style={globalstyle.container}>
               <Text style={globalstyle.title}>All Meal</Text>
         </View>
   );
}