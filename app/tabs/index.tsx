import{api} from "@/convex/_generated/api";
import { Text, View ,StyleSheet, Touchable, TouchableOpacity} from "react-native";
import useTheme from "@/hooks/userTheme";
import { useQueries, useQuery } from "convex/react";
export default function Index() {
  const {toggleDarkMode} = useTheme();
     const todos = useQuery(api.todos.getTodos);
   console.log(todos);
   
  return (
    <View
      style={style.container}
    >
      <Text style={style.content}>Edit app/index.tsx to edit this screen.</Text>
      <TouchableOpacity onPress={toggleDarkMode}><text>toggle the mode </text></TouchableOpacity>
    </View>
  );
}

const style = StyleSheet.create({
  
container:{
   flex: 1,
        justifyContent: "center",
        alignItems: "center",
        


},
content:{
  fontSize:30,
},
link:{
  fontSize:20,
  color:"blue",
  textDecorationColor:"black",
  textDecorationLine:"underline",
}

});
