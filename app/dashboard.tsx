import { use, useEffect } from "react";
import { Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

const Dashboard = () => {
    const { email, isLoggedIn } = useLocalSearchParams();

    useEffect(() => {
        if (isLoggedIn !== "true") {
            router.replace("/login");
        }
    }, [isLoggedIn]);

    return (
        <View style={styles.container}>
            <View style={styles.box}>
            <Text style={{ fontSize: 20, marginBottom:15 }}>Welcome to the Dashboard </Text>
            <Text style={{ fontSize: 18, marginBottom: 20 }}>{email}</Text>

            <TouchableOpacity onPress={() => router.push({ pathname: "/profile", params: { email, isLoggedIn } })} style={styles.button}>
                <Text style={styles.buttonText}>Go to Profile</Text>
            </TouchableOpacity> 
            <TouchableOpacity onPress={() => router.replace("/login")} style={styles.button}>
                <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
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
        width: 300,
        height: 300,
        backgroundColor: "#F3E3D0",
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
        borderColor: "gray",
        borderWidth: 1,
        borderRadius: 7,
        marginBottom: 10,
        paddingHorizontal: 10,
        
    },
    button: {
        backgroundColor: "#007bff",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginBottom: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
    },
});


export default Dashboard;
