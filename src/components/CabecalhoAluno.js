import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';

export default function CabecalhoAluno() {
    return (
        <View style={styles.container}>
            <Avatar.Icon
                size={64}
                icon="school"
                style={styles.avatar}
            />

            <View style={styles.textos}>
                <Text variant="headlineSmall" style={styles.titulo}>
                    Meu Painel de Estudos
                </Text>

                <Text variant="bodyMedium" style={styles.subtitulo}>
                    Sistemas de Informação
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },

    avatar: {
        marginRight: 16,
    },

    textos: {
        flex: 1,
    },

    titulo: {
        fontWeight: 'bold',
    },

    subtitulo: {
        marginTop: 4,
        opacity: 0.7,
    },
});