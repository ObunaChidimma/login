import { View, Text, Image, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <StatusBar />

      <View
        style={{
          padding: 20,
        }}
      >
        <View style={styles.profileRow}>
          <View>
            <Text
              style={{
                textTransform: "uppercase",
                fontWeight: 500,
                fontSize: 18,
                marginBottom: 10,
              }}
            >
              Your balance
            </Text>
            <Text
              style={{
                fontWeight: 600,
                fontSize: 32,
              }}
            >
              $15,234, 300.56
            </Text>
          </View>
          <Image
            style={styles.profile}
            source={require("../../assets/images/white-woman.jpg")}
          />
        </View>
        <View
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            width: "100%",
            marginVertical: 40,
          }}
        >
          <View style={styles.actionBox}>
            <Image
              style={{
                width: 40,
                height: 40,
              }}
              source={require("../../assets/images/buy.png")}
            />
            <Text
              style={{
                textTransform: "uppercase",
                fontSize: 16,
              }}
            >
              buy
            </Text>
          </View>

          <View style={styles.actionBox1}>
            <Image
              style={{
                width: 40,
                height: 40,
              }}
              source={require("../../assets/images/sell.png")}
            />
            <Text>sell</Text>
          </View>

          <View style={styles.actionBox2}>
            <Image
              style={{
                width: 40,
                height: 40,
              }}
              source={require("../../assets/images/exchange.png")}
            />
            <Text>exchange</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: "100%",
    height: "100%",
    padding: 10,
  },

  profile: {
    width: 70,
    height: 70,
    borderRadius: 50,
  },

  profileRow: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
  },

  actionBox: {
    width: "30%",
    height: 120,
    backgroundColor: "#d54d4d",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  actionBox1: {
    width: "30%",
    height: 120,
    backgroundColor: "#d5bc4d",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  actionBox2: {
    width: "30%",
    height: 120,
    backgroundColor: "#66d12c",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
