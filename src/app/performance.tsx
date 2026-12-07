import { View, Text, ScrollView, FlatList, StyleSheet } from "react-native";


const DATA = [...Array(1000).keys()]

export default function PerformanceScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.header}>ScrollView </Text>
      <View style={styles.listContainer}>
        <ScrollView>
          {DATA.map((item) => (
            <View key = {item.toString()}>
              <Text style={styles.text}>Item {item}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <Text style={styles.header}>FlatList</Text>
      <View style={styles.listContainer}>
        <FlatList
          data={DATA}
          keyExtractor={(item) => {item}}
            initialNumToRender={10}
             removeClippedSubviews={true} 
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.text}>Item {item}</Text>
            </View>
          )}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 15,
    paddingTop: 50,
  },
  header: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  listContainer: {
    flex: 1,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  text: {
    color: "white",
  },
});