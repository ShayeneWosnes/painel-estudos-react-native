import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, Button, Divider } from 'react-native-paper';

export default function ResumoAtividade() {
    return (
        <Card style={styles.card}>
            <Card.Content>
                <Text variant="titleMedium" style={styles.titulo}>
                    Próxima atividade
                </Text>

                <Divider style={styles.divisor} />

                <Text variant="titleLarge">
                    Roteiro da Aula Prática 1 - PSA II
                </Text>

                <Text variant="bodyMedium" style={styles.descricao}>
                    Aula Prática 1 - criação de uma interface utilizando componentes prontos.
                </Text>

                <Text variant="bodySmall" style={styles.entrega}>
                    Status: em desenvolvimento. Se Deus quiser, logo concluida com conceito A 😎🤩!
                </Text>
            </Card.Content>

            <Card.Actions>
                <Button mode="contained" icon="clipboard-text">
                    Ver atividade
                </Button>
            </Card.Actions>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 20,
    },

    titulo: {
        fontWeight: 'bold',
    },

    divisor: {
        marginVertical: 12,
    },

    descricao: {
        marginTop: 8,
        lineHeight: 20,
    },

    entrega: {
        marginTop: 14,
        opacity: 0.7,
    },
});