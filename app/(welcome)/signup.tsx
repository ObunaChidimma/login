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
        source={require("../../assets/images/cloud.png")}
      />

      <View style={styles.textBox}>
        <Text style={styles.firstText}>Sign Up!</Text>
        <Text style={styles.secondText}>
          Use proper information to continue
        </Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput style={styles.inputs} placeholder=" 👥 Full name" />
        <TextInput style={styles.inputs} placeholder=" 📞 Phone number" />
        <TextInput style={styles.inputs} placeholder=" 🔒 Password" secureTextEntry={true}
        />
      </View>

      <View>
      <Text style={styles.thirdText}>
        By signing up, you agree to our
        <Pressable>
        <Text style={{ color: "blue" }}>Terms & Conditions</Text>
        </Pressable>
        <Text> and </Text>
        <Pressable>
        <Text style={{ color: "blue" }}>Privacy Policy</Text>
        </Pressable>
      </Text>
      </View>

      <Pressable onPress={() => {router.push("/signup" as Href)}} style={styles.loginButton}>
        <Text style={styles.loginText}>Create Account</Text>
      </Pressable>
      <Text>
        Already have an account?
        <Pressable onPress={() => {router.push("/signin" as Href)}}>
          <Text style={{ color: "blue" }}> Sign In</Text>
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

  thirdText: {
    fontSize: 16,
    textAlign: "center",
    color: "grey",
    fontWeight: 500,
    marginTop: 10,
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
});
