import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";

export default function Home() {
    const [text, setText] = useState("")    
    const [fruit, setFruit] = useState("")   

    
    useEffect(() => {
        loadFruit()
    }, [])


    async function saveFruit() {
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    async function loadFruit() {
        const data = await AsyncStorage.getItem("fruit")
        if (data) {
            setFruit(data)
        }
    }

    async function removeFruit() {
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>🥦My Favorite Fruit🍌</Text>

            <Text style={styles.result}>
                Fruit : <Text style={styles.fruit}>{fruit || "-"}</Text>
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Enter fruit name"
                value={text}
                onChangeText={setText}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={saveFruit}>
                <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteBtn} onPress={removeFruit}>
                <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "lightyellow",
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 20
    },
    result: {
        fontSize: 16,
        marginBottom: 10
    },
    fruit: {
        fontWeight: "bold",
        color: "#2E7D32"
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        backgroundColor: "#fff",
        marginBottom: 15
    },
    saveBtn: {
        width: "100%",
        backgroundColor: "#4CAF50",
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 10
    },
    deleteBtn: {
        width: "100%",
        backgroundColor: "#E53935",
        padding: 12,
        borderRadius: 8,
        alignItems: "center"
    },
    btnText: {
        color: "#fff",
        fontWeight: "bold"
    }
})
