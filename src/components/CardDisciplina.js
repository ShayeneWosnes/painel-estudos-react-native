import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, ProgressBar, Chip } from 'react-native-paper';

export default function CardDisciplina() {
    return (
        <Card style={styles.card}>
            <Card.Content>
                <Text variant="titleLarge" style={styles.titulo}>
                    Programação de Software e Aplicativo II
                </Text>

                <Text variant="bodyMedium" style={styles.texto}>
                    Progresso da disciplina
                </Text>

                <ProgressBar
                    progress={0.75}
                    style={styles.progresso}
                />

                <Text variant="bodySmall" style={styles.porcentagem}>
                    75% concluído
                </Text>

                <View style={styles.chips}>
                    <Chip icon="book-open-page-variant" style={styles.chip}>
                        PSA II
                    </Chip>

                    <Chip icon="progress-clock" style={styles.chip}>
                        Em andamento
                    </Chip>
                </View>
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 20,
    },

    titulo: {
        fontWeight: 'bold',
        marginBottom: 12,
    },

    texto: {
        marginBottom: 8,
    },

    progresso: {
        height: 8,
        borderRadius: 4,
    },

    porcentagem: {
        marginTop: 6,
        marginBottom: 16,
        opacity: 0.7,
    },

    chips: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },

    chip: {
        marginRight: 6,
    },
});