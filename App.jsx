// import React, { useEffect, useState } from 'react';
// import {
//   Platform, Alert, Text, View, Button, StyleSheet, Linking
// } from 'react-native';
// import messaging from '@react-native-firebase/messaging';
// import notifee, { AndroidImportance, AndroidStyle, EventType } from '@notifee/react-native';
// import { SafeAreaView } from 'react-native';
// import Clipboard from '@react-native-clipboard/clipboard';
// // import { WebView } from 'react-native-webview'; // For in-app HTML

// const App = () => {
//   const [token, setToken] = useState('');

//   // Get and register token
//   const getFCMToken = async () => {
//     const _token = await messaging().getToken();
//     setToken(_token);

//     await fetch("https://api.yallapush.com/api/neutonsoft-yallapush/v1/devices/register-device", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "x-verification-token": "@Neutonsoft-Yallapush-YptnKgUrp5-3UlNmdKRbV",
//         Authorization: "Bearer YOUR_JWT_TOKEN"
//       },
//       body: JSON.stringify({
//         apiKey: "f4fd26e3fef50c1b125b024f6d9d56a26d646eccb47a10f4af147a7ed6a2133d",
//         fcmtoken: token,
//         platform: Platform.OS,
//         deviceInfo: {
//           model: Platform.constants.Model,
//           osVersion: Platform.Version,
//         }

//       })
//     });
//   };

//   const requestPermissions = async () => {
//     if (Platform.OS === 'android') await notifee.requestPermission();
//     else {
//       const authStatus = await messaging().requestPermission();
//       const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED;
//       if (!enabled) return Alert.alert("Permission Denied");
//     }
//     getFCMToken();
//   };

//   const displayRichNotification = async (remoteMessage) => {
//     const { type, video_url, html_url, thumbnail, cta_title, cta_url, title, body } = remoteMessage.data || {};

//     if (type === 'video') {
//       await notifee.displayNotification({
//         title, body,
//         android: {
//           channelId: 'default',
//           style: { type: AndroidStyle.BIGPICTURE, picture: thumbnail },
//           importance: AndroidImportance.HIGH,
//           actions: [{
//             title: cta_title || 'Watch Now',
//             pressAction: { id: 'watch-video' },
//           }],
//         },
//         data: { url: cta_url || video_url },
//       });
//     } else if (type === 'html') {
//       await notifee.displayNotification({
//         title, body,
//         android: {
//           channelId: 'default',
//           importance: AndroidImportance.HIGH,
//           actions: [{
//             title: cta_title || 'Open HTML',
//             pressAction: { id: 'open-html' },
//           }],
//         },
//         data: { url: html_url || cta_url },
//       });
//     } else {
//       Alert.alert(title, body);
//     }
//   };

//   useEffect(() => {
//     requestPermissions();
//     const unsubscribe = messaging().onMessage(async remoteMessage => {
//       await displayRichNotification(remoteMessage);
//     });
//     messaging().setBackgroundMessageHandler(async remoteMessage => {
//       await displayRichNotification(remoteMessage);
//     });
//     notifee.onForegroundEvent(async ({ type, detail }) => {
//       if (type === EventType.ACTION_PRESS && detail.pressAction?.id && detail.notification?.data?.url) {
//         Linking.openURL(detail.notification.data.url);
//         // Use your own navigator to route to WebView if desired.
//       }
//     });

//     notifee.createChannel({
//       id: 'default',
//       name: 'Default Channel',
//     });

//     return () => unsubscribe();
//   }, []);

//   const copyToClipboard = () => {
//     Clipboard.setString(token);
//     Alert.alert("Copied", "FCM token copied to clipboard!");
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <View style={styles.container}>
//         <Text style={styles.tokenText}>FCM Token:</Text>
//         <Text selectable style={styles.tokenValue}>{token || "Fetching token..."}</Text>
//         {token ? (
//           <Button title="Copy Token" onPress={copyToClipboard} />
//         ) : null}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: '#fff' },
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
//   tokenText: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
//   tokenValue: { fontSize: 14, textAlign: 'center', marginBottom: 16 },
// });

// export default App;
// import React from 'react';
// import { SafeAreaView } from 'react-native';
// import HomeScreen from './src/screens/HomeScreen';

// const App = () => {
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
//       <HomeScreen />
//     </SafeAreaView>
//   );
// };

// export default App;


// App.jsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import FlashMessage from 'react-native-flash-message';
import HomeScreen from './src/screens/HomeScreen';
import messaging from "@react-native-firebase/messaging";

async function requestPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    console.log("🔐 Permission:", enabled);

    if (!enabled) {
        alert("Please enable notifications");
    }
}

requestPermission();

const App = () => {
    return (
        <NavigationContainer>
            <HomeScreen />
            <FlashMessage position="top" floating animationDuration={400} />
        </NavigationContainer>
    );
};

export default App;

