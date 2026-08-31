import React from 'react';
import { SafeAreaView, StyleSheet, ScrollView, View } from 'react-native';
import { Text } from 'react-native-paper';

import CabecalhoAluno from '../components/CabecalhoAluno';
import CardDisciplina from '../components/CardDisciplina';
import ResumoAtividade from '../components/ResumoAtividade';

export default function Home() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.conteudo}>
                <CabecalhoAluno />

                <View style={styles.secao}>
                    <Text variant="titleMedium" style={styles.tituloSecao}>
                        Minha disciplina
                    </Text>

                    <CardDisciplina />
                </View>

                <View style={styles.secao}>
                    <ResumoAtividade />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f6f8',
    },

    conteudo: {
        padding: 20,
        paddingBottom: 40,
    },

    secao: {
        marginBottom: 10,
    },

    tituloSecao: {
        fontWeight: 'bold',
        marginBottom: 12,
    },
});