
import { useRouter } from "expo-router";
import { Pressable, View, Text, StyleSheet } from "react-native";



const Inicio = () => {

    const router= useRouter();

    return(

        <View style = {styles.container}>
            <Text style = {styles.title}>Protecto Final React Native</Text>
            <Text style = {styles.subtitle}>Calculadora para sistema operativo android</Text>
                <Pressable style= {({ pressed }) => ({
                    ...styles.button,
                    opacity: pressed ? 1 : 0.7,
                })} onPress={() => router.push('/calculadora')}>
                    <Text style={styles.buttonText}>Vamos a la Calculadora!</Text>
                </Pressable>

        </View>
    );

};



export default Inicio;

const styles = StyleSheet.create({


    container:{

        flex: 1,
        justifyContent: 'center',
        padding: 20,

    },

    title:{
        textAlign: "center",
        justifyContent: 'center',
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 10,
        color:"#FF00FF",

    },

    subtitle:{
        textAlign: "center",
        justifyContent: 'center',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: "#CCFF00",
    },

    button:{
        marginBottom: 10,
        backgroundColor: "#302c26ff",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,

    },

    buttonText:{
        textAlign: "center",
        justifyContent: 'center',
        color: "#00BFFF",
        fontWeight:"bold",
        fontSize: 25,

    },
})