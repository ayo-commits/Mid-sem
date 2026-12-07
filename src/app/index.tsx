import { View, Text, Image, ScrollView, Pressable, StyleSheet } from "react-native";
import {theme} from "../../src/theme";

export default function Index() {
  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.header}>
        <View style={styles.leftSide}>
          <View style={styles.profileCircle}>
            <Text style={styles.profileLetter}>A</Text>
          </View>
          <View style={styles.nameBox}>
            <Text style={styles.greyText}>Total investment</Text>
            <Text style={styles.whiteText}>$4,251.56</Text>
          </View>
        </View>
        <Pressable>
          <Text style={{ color: "white", fontSize: 20 }}>⚙️</Text>
        </Pressable>
      </View>

  
      <View style={styles.middleRow}>
        <Image
          source={require("../../assets/images/Frame.png")}
          style={styles.mapImage} 
        />
      </View>

      <View style={styles.availableStocks}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Stocks</Text>
          <Pressable>
            <Text style={styles.seeAllText}>See all {'>'}</Text>
          </Pressable>
        </View>

        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.stockCard}> 
            <Image
              source={require("../../assets/images/ba283895f77be03f81f505cccd1b79767db113dc (1).png")}
              style={styles.stockImage} 
            />
            <Text style={styles.stockTitle}>Millmondo</Text>
            <Text style={styles.stockReturn}>18.6% return in 3 months</Text>
          </View>

          <View style={styles.stockCard}>
            <Image
              source={require("../../assets/images/acd8389ebe71deae0dc63a0303c30a63d0783631.png")}
              style={styles.stockImage}
            />
            <Text style={styles.stockTitle}>Millmondo</Text>
            <Text style={styles.stockReturn}>7.5% return in 7 months</Text>
          </View>
        </ScrollView>
      </View>

      
      <View style={styles.activeInvest}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Investments</Text>
          <Pressable>
            <Text style={styles.seeAllText}>See all {'>'}</Text>
          </Pressable>
        </View>
        <View style={styles.investCard}>
            <Image
              source={require("../../assets/images/bf9de10a5152f396fe13c76da4633151c09b4b45.png")}
              style={styles.stockImage}
            />
            <Text style={styles.stockTitle}>Millmondo</Text>
            <Text style={styles.stockReturn}>7.5% return in 7 months</Text>
          </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.lg,
  },
  leftSide: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.lg,
    backgroundColor: "#2A3B2E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: theme.spacing.sm,
  },
  profileLetter: {
    color: "white",
    fontWeight: "bold",
  },
  nameBox: {
    justifyContent: "center",
  },
  greyText: {
    color: "gray",
    fontSize: 12,
  },
  whiteText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  middleRow: {
    height: 180,
    borderRadius: theme.radius.lg,
    overflow: "hidden",
    marginBottom: theme.spacing.lg,
  },
  mapImage: {
    width: "100%",              
    height: "100%",              
    resizeMode: "cover",         
  },
  availableStocks: {
    marginBottom: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  seeAllText: {
    color: "gray",
    fontSize: 12,
  },
  stockCard: {
    width: 140,
    backgroundColor: "#1E1E1E",
    borderRadius: theme.spacing.md,
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  stockImage: {
    width: "100%",
    height: 80,
    borderRadius: theme.radius.md,
    marginBottom:  theme.spacing.sm,
    resizeMode: "cover",
  },
  stockTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  stockReturn: {
    color: "#4CAF50",
    fontSize: 10,
  },
  activeInvest: {
    height: 100, 
  }
});