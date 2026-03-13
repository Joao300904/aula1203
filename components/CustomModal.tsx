import { Button, Image, Modal, Text, View } from "react-native";

export default function CustomModal({
    isOpen,
    title,
    url,
    setIsOpen,
}: {
    isOpen: boolean;
    title?: string;
    url?: string;
    setIsOpen: (isOpen: boolean) => void;
}) {
    return (
        <Modal animationType="slide" visible={isOpen}>
            <View
                style={{
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                    padding: 20
                }}
            >
                <Text style={{ fontSize: 16 }}>{title}</Text>
                {url && (
                    <Image
                        source={{ uri: url }}
                        style={{ width: "100%", height: 300, objectFit: "cover" }}
                    />
                )}
                <Button title="Fechar" onPress={() => setIsOpen(false)} />
            </View>
        </Modal>
    );
}

