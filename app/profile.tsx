import { router, useLocalSearchParams } from "expo-router";
import { Text, Image, View, TouchableOpacity, StyleSheet } from "react-native";

const Profile = () => {
     const { email } = useLocalSearchParams();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" , gap:10}}>
            <View style={styles.box}>
            <Image
                source={require("@/assets/images/profpic.png")}
                style={{ width: 150, height: 150, borderRadius: 75, marginBottom: 20 }}
            />
            <Text style={styles.text}>🟢 Active</Text>
            <Text style={styles.text}>{email}</Text>

            <TouchableOpacity onPress={() => router.back()} style={styles.button}>
                <Text style={styles.buttonText}>Back to Dashboard</Text>
            </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        width: 300,
        height: 400,
        backgroundColor: "#81A6C6",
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
    text:{
        fontSize: 20, 
        marginBottom: 10 ,
        color: "#fff",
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
})

export default Profile;