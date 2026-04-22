import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

// the login

export default function StartScreen() {
  const ctaButtons = [
    {
      id: "1",
      icon: require("../../assets/images/buy.png"),
      title: "Add Fund",
    },
    {
      id: "2",
      icon: require("../../assets/images/sell.png"),
      title: "Withdraw",
    },
    {
      id: "3",
      icon: require("../../assets/images/exchange.png"),
      title: "Swap",
    },
    {
      id: "4",
      icon: require("../../assets/images/google.png"),
      title: "Statement",
    },
  ];

  const navButton = [
    {
      id: "1",
      title: "Continue with Email",
      icon: require("../../assets/images/email.png"),
    },
    {
      id: "2",
      title: "Continue with Google",
      icon: require("../../assets/images/google.png"),
    },
    {
      id: "3",
      title: "Continue with Apple",
      icon: require("../../assets/images/apple.png"),
    },
  ];
  return (
    <View style={styles.root}>
      <StatusBar />

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 5,
        }}
      >
        {ctaButtons.map((item, idx) => {
          return (
            <View
              key={item.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Pressable
                style={{
                  width: 100,
                  height: 100,
                  backgroundColor: "#ece90f",
                  borderRadius: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image style={{ width: 40, height: 40 }} source={item.icon} />
              </Pressable>

              <Text>{item.title}</Text>
            </View>
          );
        })}
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          marginVertical: 30,
        }}
      >
        {navButton.map((item) => {
          return (
            <View
              key={item.id}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Pressable
                style={{
                  width: 300,
                  backgroundColor: "#023361",
                  paddingVertical: 15,
                  borderRadius: 50,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                  gap: 20,
                }}
              >
                <Image style={{ width: 30, height: 30 }} source={item.icon} />
                <Text style={{ fontSize: 16, fontWeight: 500, color: "white" }}>
                  {item.title}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
      <Image
        style={styles.image}
        source={require("../../assets/images/logo.png")}
      />

      <View>
        <Text style={styles.topText}>Welcome Back!</Text>
        <Text style={styles.topText}>Sign In Or Register</Text>
      </View>
      <Text style={styles.welcomeText}>
        Create an account in minutes to access exclusive features, track your
        activity, and stay updated.
      </Text>
      <View>
        <Pressable
          onPress={() => {
            router.push("/signup" as Href);
          }}
          style={styles.buttonOne}
        >
          <Text style={styles.buttonText}>Registration</Text>
        </Pressable>
        <Pressable
          onPress={() => {
            router.push("/signin" as Href);
          }}
          style={styles.buttonOne}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#ffff",
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  image: { width: 400, height: 400 },
  topText: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: 600,
  },
  welcomeText: {
    paddingVertical: 30,
    paddingHorizontal: 40,
    textAlign: "center",
    fontSize: 16,
    fontWeight: 500,
    color: "grey",
  },
  buttonOne: {
    width: 300,
    backgroundColor: "#b7e769",
    paddingVertical: 16,
    borderRadius: 50,
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    fontWeight: 500,
    fontSize: 16,
    textAlign: "center",
  },
});
