
import { View, Image, TouchableOpacity, Text } from "react-native";

export default function App() {
    return(
        <View style={{flex: 1}}>
           <Image
              source={require('../assets/images/cover-homepage.png')} 
              style={{
                width:"100%",
                height:"90%"
              }}
              resizeMode="cover"
          />
           <TouchableOpacity 
            onPress={() => alert("Welcome to Bagabean")} 
            style={{
              alignItems:"center",
              width:"100%",
              position: "absolute",
              bottom:10
            }} 
            >
              <Text
                style={{ 
                  color: "white",
                  fontSize: 20,
                  fontWeight: "bold",  
                }}
                >
                  Welcome to Bagabean!
              </Text>
            </TouchableOpacity>
        </View>
    )
}


