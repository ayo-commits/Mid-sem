import { View, Text, Image, StyleSheet, Pressable} from "react-native";


export default function Feed() {
    return (
         <View style={styles.container}>
    
      <Image 
        source={require("../../assets/images/fc08163a342d3c2bfb4e38ec30a1ede864f08e60.png")} 
        style={styles.img1} 
        resizeMode="contain" 
      />

      <View style={[StyleSheet.absoluteFill]} />    
      <View style={styles.bottomContent}>
        <Text style={styles.mainText}>
          Creating energy hurricanes in the environment.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
 

  bottomContent: {
    position: "absolute",
    bottom: 120, 
    left: 20,
    right: 20,
  },
  img1: {
   width: 375,
   height: 673,
   top: 47,
   radius: 24
   
  },

  mainText: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
    lineHeight: 44,
  },
});
    

    
