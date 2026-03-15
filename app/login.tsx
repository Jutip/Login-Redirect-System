import { Text, StyleSheet, TextInput, View, Button, Alert } from "react-native";
import { router } from "expo-router";
import { useState } from "react";

const Login = () => {
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        if (email.trim() === "" || password.trim() === "") {
            Alert.alert("Error", "Please enter both email and password.");
            return;
        }
        setIsLoggedIn(true);
        router.replace({ pathname: "/dashboard", params: { email: email, isLoggedIn: "true" } });
    };
    return (
        <View style={styles.container}>
            <View style={styles.box}>
            
            <Text style={{ fontSize: 24, marginBottom:15, color: "#000000" }}>LOGIN</Text>
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
            <Button title="Login" onPress={handleLogin} /> 
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
    },
    box: {
        width: 250,
        height: 300,
        backgroundColor: "#AACDDC",
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10,
        borderColor: "#ccc",
        borderWidth: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    input: {
        width: 200,
        height: 40,
        borderColor: "#000000",
        borderWidth: 1,
        borderRadius: 7,
        marginBottom: 10,
        paddingHorizontal: 10,
        color: "#000000",
    },
});


export default Login;
