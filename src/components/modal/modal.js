import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StyleSheet, TouchableOpacity, Pressable } from 'react-native';

/**
 * @param {{ password: string, handleClose: () => void }} props
 */
export function ModalPassword({ password, handleClose }){
    return(
        <ThemedView style={styles.container}>
            <ThemedView style={styles.content}>
                <ThemedText style={styles.title}>Senha gerada</ThemedText>
                <Pressable style={styles.innerPassword}>
                    <ThemedText style={styles.text}>{password}</ThemedText>
                </Pressable>
                <ThemedView style={styles.buttonArea}>
                    <TouchableOpacity style={styles.button} onPress={handleClose}>
                        <ThemedText style={styles.buttonText}>Voltar</ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.button, styles.buttonSave]}>
                        <ThemedText style={styles.buttonSaveText}>Salvar senha</ThemedText>
                    </TouchableOpacity>
                </ThemedView>
            </ThemedView>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "rgba(24, 24, 24, 0.6)",
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content:{
        backgroundColor: "#FFF",
        width: "85%",
        paddingTop: 24,
        paddingBottom: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
    },
    title:{
        fontSize: 20,
        fontWeight: "bold",
        color:"#000",
        marginBottom: 24,
    },
    innerPassword:{
        backgroundColor: "#0e0e0e",
        width: '90%',
        padding: 24,
        borderRadius: 8,
    },
    text:{
        color: "#FFF",
        textAlign: "center",
        fontSize: 20
    },
    buttonArea:{
        flexDirection: "row",
        width: '90%',
        marginTop: 8,
        alignItems: "center",
        justifyContent: "space-between"
    },
    button:{
        flex: 1,
        alignItems: "center",
        marginTop: 14,
        marginBottom: 14,
        padding: 18,
    },
    buttonSave:{
        backgroundColor: "#392DE9",
        borderRadius: 8,
    },
    buttonSaveText:{
        color: "#FFF",
        fontWeight: 'bold'
    }
})