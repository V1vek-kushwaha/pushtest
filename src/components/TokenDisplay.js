import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

const TokenDisplay = ({ token }) => {
    const copyToClipboard = () => {
        if (!token) return Alert.alert("Token not ready yet");
        Clipboard.setString(token);
        Alert.alert("Copied", "FCM token copied to clipboard!");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Your FCM Token:</Text>
            <Text selectable style={styles.value}>
                {token || "Fetching token..."}
            </Text>
            {token ? (
                <View style={styles.button}>
                    <Button title="Copy Token" onPress={copyToClipboard} color="#1e3c72" />
                </View>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        padding: 16,
        width: '95%',
        alignItems: 'center',
        marginTop: 10,
    },
    label: { fontSize: 16, fontWeight: 'bold', color: '#1e3c72', marginBottom: 8 },
    value: {
        fontSize: 13,
        color: '#111827',
        textAlign: 'center',
        marginBottom: 12,
    },
    button: { width: '60%' },
});

export default TokenDisplay;
