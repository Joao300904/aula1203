import CustomModal from "@/components/CustomModal";
import { useState } from "react";
import { Button, Text, TextInput, TextStyle, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function IndexScreen() {
    
    const [titulo, setTitulo] = useState("");
    const [url, setUrl] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const styleInput = {
        height: 30,
        borderColor: "red",
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        width: '100%',
        backgroundColor: "#ffffff"
    } as TextStyle;

    return (
        <SafeAreaView style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "flex-start",
            backgroundColor: "#000000"
        }}>
            <View style={{
                height: 60,
                width:"100%",
                backgroundColor: "#480083"
                }}>
        <Text style={{
            color: "white",
            fontSize: 20,
            textAlign: "center",
            lineHeight: 60,
        }}> 
        Cadastro de imagens
        
        </Text>
            </View>

            <View style={{
                flex: 1,
                padding: 20,
                gap: 10,
                margin: 30
            }}>

                <Text style={{
                    fontSize: 16,
                    color: "#ffffff"
                }}>Conteúdo da tela de cadastro de imagens</Text>
                <TextInput 
                placeholder="Título"
                style={styleInput}
                value={titulo}
                onChangeText={setTitulo}
                />

                <TextInput 
                placeholder="URL da imagem" 
                style={styleInput}
                value={url}
                onChangeText={setUrl}
                />
                <Button title="Visualizar" onPress={() => setIsOpen(true)}/>
            </View>
            {isOpen &&(
                <CustomModal
                isOpen={isOpen}
                title={titulo}
                url={url}
                setIsOpen={setIsOpen}
                />
            )}
        </SafeAreaView>
    );
}
