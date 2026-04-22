import { StatusBar } from "expo-status-bar";
import { View, Text, Image, StyleSheet, TextInput, Pressable } from "react-native";
import { type Href, router } from "expo-router";

export default function SignInScreen() {
  return (
    <View style={styles.root}>
      <StatusBar />
      <Image
        style={styles.image}
        source={require("../../assets/images/two.png")}
      />

      <View style={styles.textBox}>
        <Text style={styles.firstText}>Forget Password</Text>
        <Text style={styles.secondText}>Don't worry it happens. Please enter the phone number associated with your account.</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput style={styles.inputs} placeholder=" 📞 +91 Phone number"/>
      </View>
      <Pressable style={styles.loginButton}>
        <Text style={styles.loginText}>Send OTP</Text>
      </Pressable>

      <Text style={{
        fontWeight: 400,
        marginTop: 50,
        fontSize: 20,
      }}>
        You remember your password?
        <Pressable onPress={() => {router.push("/signin" as Href)}}>
          <Text style={{ 
            color: "blue" }}> Sign In</Text>
        </Pressable>
      </Text>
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
    padding: 30,
  },

  image: { width: 400, height: 400 },
  topText: {
    fontSize: 30,
    textAlign: "center",
    fontWeight: 600,
  },

  textBox: {
    marginTop: 20,
    textAlign: "center",
  },

  firstText: {
    fontSize: 32,
    fontWeight: 600,
    textAlign: "center",
  },

  secondText: {
    fontSize: 16,
    textAlign: "center",
    color: "grey",
    fontWeight: 500,
    marginTop: 10,
  },

  inputContainer: {
    marginVertical: 25,
  },

  inputs: {
    width: 300,
    padding: 10,
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 5,
    marginVertical: 10,
  },

  forgot: {
    color: "blue",
    textAlign: "right",
    fontWeight: 500,
    fontSize: 16,
  },

  forgotView: {
    width: 300,
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  loginButton: {
    width: 300,
    paddingVertical: 20,
    backgroundColor: "blue",
    borderRadius: 10,
    marginTop: 15,
    textAlign: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  loginText: {
    color: "#ffff",
    fontWeight: 500,
    fontSize: 16,
  }
});