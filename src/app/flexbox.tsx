import { View, Text, ScrollView, Platform, StyleSheet } from "react-native";
import { theme } from "@/theme";

export default function FlexboxChallenge() {
  return (
    <View style={styles.container}>
      
      {/*fixed header*/}
      <View style={styles.header}>
        <Text style={styles.headerText}>Flexbox </Text>
      </View>

      {/*scrollable body*/}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        
        {[...Array(20)].map((_, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardText}>Scrollable Item {i + 1}</Text>
          </View>
        ))}
      </ScrollView>

      {/*fixed footer*/}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer</Text>
      </View>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    height: 80,
    backgroundColor: "#2A3B2E",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: theme.spacing.xl,
  },
  headerText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  body: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  bodyContent: {
    padding: theme.spacing.lg,
    
    paddingBottom: 40, 
  },
  card: {
    backgroundColor: "#333",
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.lg,
    
    //this is what makes the card change depending on the platform
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
      },
      android: {
        elevation: 8, // bigger shadow on android
      },
    }),
  },
  cardText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    height: 70,
    backgroundColor: "#e18888",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    color: "white",
    fontWeight: "bold",
  },
});