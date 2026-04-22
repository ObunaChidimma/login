import { type Href, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  Pressable,
} from "react-native";

export default function SignInScreen() {
  return (
    <View style={styles.root}>
      <StatusBar />
      <Image
        style={styles.image}
        source={require("../../assets/images/three.png")}
      />

      <View style={styles.textBox}>
        <Text style={styles.firstText}>Sign In!</Text>
        <Text style={styles.secondText}>
          Enter valid username and password to continue
        </Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput style={styles.inputs} placeholder="Username" />
        <TextInput
          style={styles.inputs}
          placeholder="Password"
          secureTextEntry={true}
        />
      </View>
      <Pressable onPress={() => {router.push("/forgetPassword" as Href)}} style={styles.forgotView}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </Pressable>
      <Pressable onPress={() => {router.push("/home" as Href)}} style={styles.loginButton}>
        <Text style={styles.loginText}>Login</Text>
      </Pressable>

      <View style={styles.continueContainer}>
        <View style={styles.lines}></View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: 500,
            color: "#494545",
          }}
        >
          Or continue with
        </Text>
        <View style={styles.lines}></View>
      </View>

      <View
        style={{
          display: "flex",
          width: 300,
          flexDirection: "row",
          justifyContent: "space-between",
          marginVertical: 30,
        }}
      >
        <Pressable style={styles.socialTab}>
          <Image
            style={{
              width: 24,
              height: 24,
            }}
            source={require("../../assets/images/google.png")}
          />
          <Text>Google</Text>
        </Pressable>

        <Pressable style={styles.socialTab}>
          <Image
            style={{
              width: 24,
              height: 24,
            }}
            source={require("../../assets/images/facebook.png")}
          />
          <Text>Facebook</Text>
        </Pressable>
      </View>

      <View  style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginTop: 2,
      }}>
      <Text style={{
        fontSize: 16,
        fontWeight: 500,
        color: "#828080",
      }}>
        Don't have an account?
        <Pressable onPress={() => {router.push("/signup" as Href)}}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500,
            color: "#007bff",
          }}> Sign Up</Text>
        </Pressable>
      </Text>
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
  },

  lines: {
    width: 40,
    height: 2,
    backgroundColor: "#ccc",
  },

  continueContainer: {
    display: "flex",
    marginTop: 10,
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },

  socialTab: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
});
