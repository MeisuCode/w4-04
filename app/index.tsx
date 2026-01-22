import { View, Text, TextInput, TouchableOpacity, StyleSheet, Button } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from "react";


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
        if (data != "") {
            setFruit(data!.toString())
        }
    }
    async function removeFruit() {
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }
    return (

        <View style={myStyles.container}>
            <Text style={TextStyle.Text}>  Fruit : {fruit} </Text>

            <TextInput style={myStyles.input} value={text} onChangeText={setText} />

            <TouchableOpacity onPress={saveFruit}>
                <Text style={TextStyle.Text2}>          บันทึก          </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeFruit}>
                <Text style={TextStyle.Text1}>            ลบ            </Text>
            </TouchableOpacity>
        </View>


    )
}

const myStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#333333",
    },
    input: {
        borderRadius: 10,
        borderWidth: 1.5,
        width: "80%",
        backgroundColor: "#F5F5F5",
        marginBottom:10
    },
    Sty: {
        backgroundColor: "#F5F5F5",
        width: 1
    },
})
const TextStyle = StyleSheet.create({
    Text1: {
        fontSize: 17,
        paddingVertical: 5,
        paddingHorizontal: 50,
        backgroundColor: "#FFCDD2",
        borderRadius: 10,
        borderWidth: 2,
        margin: 2,
        alignItems: 'center',
        marginVertical: 8,
    },
    Text2: {
        fontSize: 17,
        backgroundColor: "#C8E6C9",
        borderRadius: 10,
        borderWidth: 2,
        margin: 2,
        paddingHorizontal: 60,
        paddingVertical: 5,

    },

    Text: {
        fontSize: 17,
        backgroundColor: "#fff",
        borderRadius: 10,
        borderWidth: 2,
        margin: 3,
    }

})
