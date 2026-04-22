import { Stack } from "expo-router";


export default function WelcomeLayout() {
    return (
        <Stack
        initialRouteName="index"
        screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#ffffff"},
        }}
        />
    );
}