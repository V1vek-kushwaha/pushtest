// import React, { useEffect, useState } from 'react';
// import {
//     View,
//     Text,
//     Image,
//     TouchableOpacity,
//     StyleSheet,
//     Platform,
//     Alert,
//     ScrollView,
//     SafeAreaView,
//     ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Clipboard from '@react-native-clipboard/clipboard';
// import messaging from '@react-native-firebase/messaging';
// import notifee, { AndroidImportance, AndroidStyle } from '@notifee/react-native';
// import { showMessage } from 'react-native-flash-message';

// const HomeScreen = () => {
//     const [token, setToken] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [permissionGranted, setPermissionGranted] = useState(false);

//     // ✅ Create notification channel for Android
//     const createNotificationChannel = async () => {
//         try {
//             await notifee.createChannel({
//                 id: 'default',
//                 name: 'Default Channel',
//                 importance: AndroidImportance.HIGH,
//                 sound: 'default',
//             });
//             console.log('📢 Notification channel created');
//         } catch (error) {
//             console.error('Channel creation error:', error);
//         }
//     };

//     // ✅ Handle notification display
//     // ✅ Handle notification display
//     const displayRichNotification = async (remoteMessage) => {
//         try {
//             console.log("📩 Processing notification:", remoteMessage);

//             const data = remoteMessage.data || {};
//             const notification = remoteMessage.notification || {};

//             // Use data payload first (for rich notifications), fallback to notification payload
//             const title = data.title || notification.title || "New Notification";
//             const body = data.body || notification.body || "You have a new message!";
//             const image = data.image || data.thumbnail || notification.image;

//             console.log("🖼️ Image URL:", image);

//             const androidOptions = {
//                 channelId: "default",
//                 // smallIcon: "ic_notification", // Use the icon we created
//                 pressAction: {
//                     id: "default",
//                     launchActivity: "default"
//                 },
//                 importance: AndroidImportance.HIGH,
//             };

//             // 🖼 IMAGE NOTIFICATION - Only set if image exists
//             if (image && image.trim() !== '') {
//                 console.log("🎨 Setting big picture style with image:", image);
//                 androidOptions.style = {
//                     type: AndroidStyle.BIGPICTURE,
//                     picture: image,
//                 };
//                 // Also set large icon for image notifications
//                 androidOptions.largeIcon = image;
//             }

//             // 🎥 VIDEO NOTIFICATION
//             if (data.type === "video") {
//                 androidOptions.actions = [
//                     {
//                         title: data.cta_title || "Watch Now",
//                         pressAction: { id: "watch-video" },
//                     },
//                 ];
//             }

//             // 🌐 HTML NOTIFICATION
//             if (data.type === "html") {
//                 androidOptions.actions = [
//                     {
//                         title: data.cta_title || "Open HTML",
//                         pressAction: { id: "open-html" },
//                     },
//                 ];
//             }

//             // 🚀 Display notification
//             await notifee.displayNotification({
//                 id: data.notificationId || Date.now().toString(),
//                 title,
//                 body,
//                 data: data,
//                 android: androidOptions,
//             });

//             console.log("✅ Notification displayed successfully");

//             // Show flash message for foreground
//             showMessage({
//                 message: title,
//                 description: body,
//                 type: "info",
//                 backgroundColor: "#FF8A00",
//                 color: "#fff",
//                 duration: 3000,
//             });

//         } catch (error) {
//             console.error('❌ Notification display error:', error);
//             // Fallback: Show basic notification without rich features
//             try {
//                 await notifee.displayNotification({
//                     title: "New Notification",
//                     body: "You have a new message",
//                     android: {
//                         channelId: 'default',
//                         smallIcon: 'ic_notification',
//                         pressAction: { id: 'default' },
//                     },
//                 });
//             } catch (fallbackError) {
//                 console.error('❌ Fallback notification also failed:', fallbackError);
//             }
//         }
//     };

//     // ✅ Handle foreground notifications
//     const listenForForegroundNotifications = () => {
//         return messaging().onMessage(async (remoteMessage) => {
//             console.log("📱 Foreground message received:", remoteMessage);
//             await displayRichNotification(remoteMessage);
//         });
//     };

//     // ✅ Handle background/quit state notifications
//     const setupBackgroundHandler = () => {
//         messaging().setBackgroundMessageHandler(async (remoteMessage) => {
//             console.log("📱 Background message received:", remoteMessage);
//             await displayRichNotification(remoteMessage);
//         });
//     };

//     // ✅ Register device token with backend
//     const registerDeviceToken = async (fcmToken) => {
//         try {
//             setLoading(true);
//             const response = await fetch("https://api.yallapush.com/api/neutonsoft-yallapush/v1/devices/register-device", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     "x-verification-token": "@Neutonsoft-Yallapush-YptnKgUrp5-3UlNmdKRbV",
//                     Authorization: "Bearer YOUR_JWT_TOKEN"
//                 },
//                 body: JSON.stringify({
//                     projectApiKey: "c4ed66b2fd9d95a00f954242baba266528033616c03502ed59aafc87ce9930f0",
//                     fcmtoken: fcmToken,
//                     platform: Platform.OS,
//                     isUserLoggedIn: true,
//                     deviceInfo: {
//                         model: Platform.constants?.Model || 'Unknown',
//                         osVersion: Platform.Version,
//                     }
//                 })
//             });

//             if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//             const result = await response.json();
//             console.log('✅ Device registered:', result);
//             Alert.alert('Success', 'Notifications enabled & device registered!');
//         } catch (error) {
//             console.error('Register Device Error:', error);
//             Alert.alert('Error', 'Could not register your device.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ✅ Get and Register FCM Token
//     const getFCMToken = async () => {
//         try {
//             // Check if token already exists
//             const currentToken = await messaging().getToken();
//             if (currentToken) {
//                 console.log('📱 FCM Token:', currentToken);
//                 setToken(currentToken);
//                 await registerDeviceToken(currentToken);
//                 return;
//             }

//             // Request permission if no token
//             await requestPermission();
//         } catch (error) {
//             console.error('Token Error:', error);
//             Alert.alert('Error', 'Failed to get FCM token.');
//         }
//     };

//     // ✅ Request Notification Permission
//     const requestPermission = async () => {
//         try {
//             const authStatus = await messaging().requestPermission();
//             const enabled =
//                 authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//                 authStatus === messaging.AuthorizationStatus.PROVISIONAL;

//             if (enabled) {
//                 console.log('✅ Notification permission granted');
//                 setPermissionGranted(true);
//                 await createNotificationChannel();

//                 // Get token after permission
//                 const fcmToken = await messaging().getToken();
//                 setToken(fcmToken);
//                 await registerDeviceToken(fcmToken);
//             } else {
//                 setPermissionGranted(false);
//                 Alert.alert('Permission Denied', 'Please enable notifications to continue.');
//             }
//         } catch (error) {
//             console.error('Permission Error:', error);
//             Alert.alert('Error', 'Something went wrong while requesting permission.');
//         }
//     };

//     const copyToClipboard = () => {
//         if (token) {
//             Clipboard.setString(token);
//             Alert.alert('Copied', 'FCM token copied to clipboard!');
//         } else {
//             Alert.alert('Error', 'No token available to copy.');
//         }
//     };

//     useEffect(() => {
//         const initializeNotifications = async () => {
//             try {
//                 // Create channel
//                 await createNotificationChannel();

//                 // Setup background handler
//                 setupBackgroundHandler();

//                 // Check current permission status
//                 const enabled = await messaging().hasPermission();
//                 if (enabled) {
//                     setPermissionGranted(true);
//                     await getFCMToken();
//                 }

//                 // Listen for foreground messages
//                 const unsubscribeForeground = listenForForegroundNotifications();

//                 // Listen for token refresh
//                 const unsubscribeTokenRefresh = messaging().onTokenRefresh((newToken) => {
//                     console.log('🔄 Token refreshed:', newToken);
//                     setToken(newToken);
//                     registerDeviceToken(newToken);
//                 });

//                 return () => {
//                     unsubscribeForeground();
//                     unsubscribeTokenRefresh();
//                 };
//             } catch (error) {
//                 console.error('Initialization error:', error);
//             }
//         };

//         initializeNotifications();
//     }, []);

//     return (
//         <LinearGradient colors={['#0C1B47', '#10235B']} style={styles.container}>
//             <SafeAreaView style={styles.safeArea}>
//                 <ScrollView contentContainerStyle={styles.scroll}>
//                     {/* Logo */}
//                     <Image
//                         source={require('../../assets/images/logo2.png')}
//                         style={styles.logo}
//                         resizeMode="contain"
//                     />

//                     {/* Illustration */}
//                     <Image
//                         source={require('../../assets/images/logo.png')}
//                         style={styles.illustration}
//                         resizeMode="contain"
//                     />

//                     {/* Text Content */}
//                     <Text style={styles.title}>
//                         Blazing Fast {'\n'}
//                         <Text style={styles.highlight}>Push Notifications</Text>
//                     </Text>
//                     <Text style={styles.subtitle}>Seamless & Reliable Delivery</Text>

//                     <Text style={styles.description}>
//                         Supercharge your engagement with YallaPush's Firebase-powered platform.
//                         Deliver personalized push notifications at scale with 99.9% success rates,
//                         automation, and real-time analytics.
//                     </Text>

//                     {/* Features */}
//                     <View style={styles.featuresContainer}>
//                         <View style={styles.featureCard}>
//                             <Image
//                                 source={require('../../assets/images/credit.png')}
//                                 style={styles.icon}
//                                 resizeMode="contain"
//                             />
//                             <Text style={styles.featureTitle}>No Credit Card Required</Text>
//                             <Text style={styles.featureText}>Start free without any payment setup.</Text>
//                         </View>

//                         <View style={styles.featureCard}>
//                             <Image
//                                 source={require('../../assets/images/success.png')}
//                                 style={styles.icon}
//                                 resizeMode="contain"
//                             />
//                             <Text style={styles.featureTitle}>99.9% Delivery Success</Text>
//                             <Text style={styles.featureText}>Reliable delivery across all devices.</Text>
//                         </View>
//                     </View>

//                     {/* Token Display */}
//                     {token ? (
//                         <View style={styles.tokenContainer}>
//                             <Text style={styles.tokenLabel}>Your FCM Token:</Text>
//                             <Text style={styles.tokenText} numberOfLines={3}>
//                                 {token}
//                             </Text>
//                             <TouchableOpacity style={styles.copyBox} onPress={copyToClipboard}>
//                                 <Text style={styles.copyText}>Copy FCM Token</Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : null}

//                     {/* Buttons */}
//                     {!permissionGranted ? (
//                         <TouchableOpacity style={styles.allowButton} onPress={requestPermission}>
//                             <Text style={styles.allowText}>Allow Notifications</Text>
//                         </TouchableOpacity>
//                     ) : loading ? (
//                         <ActivityIndicator color="#FF8A00" style={{ marginTop: 25 }} />
//                     ) : (
//                         <Text style={styles.fetchingText}>
//                             {token ? 'Ready to receive notifications!' : 'Setting up notifications...'}
//                         </Text>
//                     )}
//                 </ScrollView>
//             </SafeAreaView>
//         </LinearGradient>
//     );
// };

// const styles = StyleSheet.create({
//     container: { flex: 1 },
//     safeArea: { flex: 1 },
//     scroll: {
//         alignItems: 'center',
//         padding: 20,
//         paddingBottom: 50,
//         minHeight: '100%'
//     },
//     logo: { width: 180, height: 60, marginVertical: 30 },
//     illustration: { width: '90%', height: 220, marginVertical: 10 },
//     title: {
//         fontSize: 26,
//         color: '#fff',
//         fontWeight: '700',
//         textAlign: 'center',
//         marginTop: 10,
//     },
//     highlight: { color: '#FF8A00' },
//     subtitle: {
//         fontSize: 18,
//         color: '#fff',
//         fontWeight: '600',
//         marginTop: 6
//     },
//     description: {
//         color: '#C3C9E9',
//         textAlign: 'center',
//         marginTop: 10,
//         fontSize: 14,
//         lineHeight: 22,
//         marginHorizontal: 10,
//     },
//     featuresContainer: {
//         marginTop: 25,
//         width: '100%',
//         alignItems: 'center'
//     },
//     featureCard: {
//         width: '90%',
//         backgroundColor: '#142A63',
//         borderRadius: 16,
//         paddingVertical: 16,
//         paddingHorizontal: 18,
//         marginBottom: 14,
//         alignItems: 'center',
//         shadowColor: '#000',
//         shadowOpacity: 0.2,
//         shadowOffset: { width: 0, height: 2 },
//         elevation: 3,
//     },
//     icon: { width: 40, height: 40, marginBottom: 10 },
//     featureTitle: {
//         color: '#FF8A00',
//         fontSize: 16,
//         fontWeight: '700',
//         textAlign: 'center',
//         marginBottom: 4,
//     },
//     featureText: {
//         color: '#C3C9E9',
//         fontSize: 13,
//         textAlign: 'center'
//     },
//     tokenContainer: {
//         width: '100%',
//         alignItems: 'center',
//         marginTop: 20,
//     },
//     tokenLabel: {
//         color: '#FF8A00',
//         fontSize: 16,
//         fontWeight: '600',
//         marginBottom: 8,
//     },
//     tokenText: {
//         color: '#C3C9E9',
//         fontSize: 12,
//         textAlign: 'center',
//         backgroundColor: '#142A63',
//         padding: 12,
//         borderRadius: 8,
//         width: '100%',
//         marginBottom: 12,
//     },
//     allowButton: {
//         backgroundColor: '#FF8A00',
//         paddingVertical: 12,
//         paddingHorizontal: 40,
//         borderRadius: 25,
//         marginTop: 25,
//     },
//     allowText: {
//         color: '#fff',
//         fontWeight: '700',
//         fontSize: 16
//     },
//     copyBox: {
//         borderColor: '#FF8A00',
//         borderWidth: 1.5,
//         borderRadius: 25,
//         paddingVertical: 10,
//         paddingHorizontal: 30,
//     },
//     copyText: {
//         color: '#FF8A00',
//         fontWeight: '600'
//     },
//     fetchingText: {
//         color: '#C3C9E9',
//         marginTop: 15,
//         textAlign: 'center'
//     },
// });

// export default HomeScreen;






import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Platform,
    Alert,
    ScrollView,
    SafeAreaView,
    ActivityIndicator,
    Linking, // Add this import
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Clipboard from '@react-native-clipboard/clipboard';
import messaging from '@react-native-firebase/messaging';
import notifee, {
    AndroidImportance,
    AndroidStyle,
    EventType // Add this import
} from '@notifee/react-native';
import { showMessage } from 'react-native-flash-message';

const HomeScreen = () => {
    const [token, setToken] = useState('');
    const [loading, setLoading] = useState(false);
    const [permissionGranted, setPermissionGranted] = useState(false);

    // ✅ Create notification channel for Android
    const createNotificationChannel = async () => {
        try {
            await notifee.createChannel({
                id: 'default',
                name: 'Default Channel',
                importance: AndroidImportance.HIGH,
                sound: 'default',
            });
            console.log('📢 Notification channel created');
        } catch (error) {
            console.error('Channel creation error:', error);
        }
    };

    // ✅ Handle URL Navigation
    const handleUrlNavigation = async (url) => {
        try {
            console.log('🔗 Opening URL:', url);

            // Check if the URL can be opened
            const supported = await Linking.canOpenURL(url);

            if (supported) {
                await Linking.openURL(url);
                console.log('✅ URL opened successfully');
            } else {
                Alert.alert('Error', `Cannot open URL: ${url}`);
                console.log('❌ Cannot open URL:', url);
            }
        } catch (error) {
            console.error('❌ URL navigation error:', error);
            Alert.alert('Error', 'Failed to open the link');
        }
    };

    // ✅ Handle notification display
    const displayRichNotification = async (remoteMessage) => {
        try {
            console.log("📩 Processing notification:", remoteMessage);

            const data = remoteMessage.data || {};
            const notification = remoteMessage.notification || {};

            // Use data payload first (for rich notifications), fallback to notification payload
            const title = data.title || notification.title || "New Notification";
            const body = data.body || notification.body || "You have a new message!";
            const image = data.image || data.thumbnail || notification.image;

            console.log("🖼️ Image URL:", image);

            const androidOptions = {
                channelId: "default",
                // smallIcon: "ic_notification",
                pressAction: {
                    id: "default",
                    launchActivity: "default"
                },
                importance: AndroidImportance.HIGH,
            };

            // 🖼 IMAGE NOTIFICATION
            if (image && image.trim() !== '') {
                console.log("🎨 Setting big picture style with image:", image);
                androidOptions.style = {
                    type: AndroidStyle.BIGPICTURE,
                    picture: image,
                };
                androidOptions.largeIcon = image;
            }

            // 🎥 VIDEO NOTIFICATION
            if (data.type === "video") {
                androidOptions.actions = [
                    {
                        title: data.cta_title || "Watch Now",
                        pressAction: {
                            id: "watch-video",
                            launchActivity: "default"
                        },
                    },
                ];
            }

            // 🌐 HTML NOTIFICATION
            if (data.type === "html") {
                androidOptions.actions = [
                    {
                        title: data.cta_title || "Open HTML",
                        pressAction: {
                            id: "open-html",
                            launchActivity: "default"
                        },
                    },
                ];
            }

            // 🚀 Display notification
            await notifee.displayNotification({
                id: data.notificationId || Date.now().toString(),
                title,
                body,
                data: data, // Make sure all data is passed for button handlers
                android: androidOptions,
            });

            console.log("✅ Notification displayed successfully");

            // Show flash message for foreground
            showMessage({
                message: title,
                description: body,
                type: "info",
                backgroundColor: "#FF8A00",
                color: "#fff",
                duration: 3000,
            });

        } catch (error) {
            console.error('❌ Notification display error:', error);
        }
    };

    // ✅ Handle notification button clicks
    const handleNotificationActions = () => {
        return notifee.onForegroundEvent(async ({ type, detail }) => {
            console.log('🔘 Notification event:', type, detail);

            if (type === EventType.ACTION_PRESS && detail.pressAction) {
                const actionId = detail.pressAction.id;
                const notificationData = detail.notification?.data || {};

                console.log("🔘 Button clicked:", actionId, notificationData);

                switch (actionId) {
                    case 'watch-video':
                        // Handle video action
                        const videoUrl = notificationData.video_url || notificationData.cta_url;
                        if (videoUrl) {
                            await handleUrlNavigation(videoUrl);
                            Alert.alert(
                                'Video Content',
                                `Opening video: ${videoUrl}`,
                                [{ text: 'OK' }]
                            );
                        } else {
                            Alert.alert('Info', 'No video URL provided');
                        }
                        break;

                    case 'open-html':
                        // Handle HTML action
                        const htmlUrl = notificationData.html_url || notificationData.cta_url;
                        if (htmlUrl) {
                            await handleUrlNavigation(htmlUrl);
                            Alert.alert(
                                'HTML Content',
                                `Opening web content: ${htmlUrl}`,
                                [{ text: 'OK' }]
                            );
                        } else {
                            Alert.alert('Info', 'No HTML URL provided');
                        }
                        break;

                    case 'default':
                        // Handle default notification tap
                        const defaultUrl = notificationData.url || notificationData.cta_url;
                        if (defaultUrl) {
                            await handleUrlNavigation(defaultUrl);
                        }
                        break;

                    default:
                        console.log('Unknown action:', actionId);
                        break;
                }
            }

            // Also handle when user taps the notification itself (not a button)
            if (type === EventType.PRESS) {
                const notificationData = detail.notification?.data || {};
                const url = notificationData.url || notificationData.cta_url;

                if (url) {
                    await handleUrlNavigation(url);
                } else {
                    // If no URL, show notification details
                    Alert.alert(
                        notificationData.title || 'Notification',
                        notificationData.body || 'You have a new message',
                        [{ text: 'OK' }]
                    );
                }
            }

            // Handle dismiss events if needed
            if (type === EventType.DISMISSED) {
                console.log('Notification dismissed');
            }
        });
    };

    // ✅ Handle background notification actions
    const setupBackgroundNotificationHandler = () => {
        notifee.onBackgroundEvent(async ({ type, detail }) => {
            const { notification, pressAction } = detail;

            if (type === EventType.ACTION_PRESS && pressAction) {
                const actionId = pressAction.id;
                const notificationData = notification?.data || {};

                console.log('📱 Background action:', actionId, notificationData);

                let urlToOpen = null;

                switch (actionId) {
                    case 'watch-video':
                        urlToOpen = notificationData.video_url || notificationData.cta_url;
                        break;
                    case 'open-html':
                        urlToOpen = notificationData.html_url || notificationData.cta_url;
                        break;
                    case 'default':
                        urlToOpen = notificationData.url || notificationData.cta_url;
                        break;
                    default:
                        break;
                }

                if (urlToOpen) {
                    try {
                        await Linking.openURL(urlToOpen);
                        console.log('✅ Background URL opened:', urlToOpen);
                    } catch (error) {
                        console.error('❌ Background URL error:', error);
                    }
                }
            }
        });
    };

    // ✅ Handle foreground notifications
    const listenForForegroundNotifications = () => {
        return messaging().onMessage(async (remoteMessage) => {
            console.log("📱 Foreground message received:", remoteMessage);
            await displayRichNotification(remoteMessage);
        });
    };

    // ✅ Handle background/quit state notifications
    const setupBackgroundHandler = () => {
        messaging().setBackgroundMessageHandler(async (remoteMessage) => {
            console.log("📱 Background message received:", remoteMessage);
            await displayRichNotification(remoteMessage);
        });
    };

    // ✅ Register device token with backend
    const registerDeviceToken = async (fcmToken) => {
        try {
            setLoading(true);
            const response = await fetch("https://api.yallapush.com/api/neutonsoft-yallapush/v1/devices/register-device", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-verification-token": "@Neutonsoft-Yallapush-YptnKgUrp5-3UlNmdKRbV",
                    Authorization: "Bearer YOUR_JWT_TOKEN"
                },
                body: JSON.stringify({
                    projectApiKey: "c4ed66b2fd9d95a00f954242baba266528033616c03502ed59aafc87ce9930f0",
                    fcmtoken: fcmToken,
                    platform: Platform.OS,
                    isUserLoggedIn: true,
                    deviceInfo: {
                        model: Platform.constants?.Model || 'Unknown',
                        osVersion: Platform.Version,
                    }
                })
            });

            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            const result = await response.json();
            console.log('✅ Device registered:', result);
            Alert.alert('Success', 'Notifications enabled & device registered!');
        } catch (error) {
            console.error('Register Device Error:', error);
            Alert.alert('Error', 'Could not register your device.');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Get and Register FCM Token
    const getFCMToken = async () => {
        try {
            const currentToken = await messaging().getToken();
            if (currentToken) {
                console.log('📱 FCM Token:', currentToken);
                setToken(currentToken);
                await registerDeviceToken(currentToken);
                return;
            }
            await requestPermission();
        } catch (error) {
            console.error('Token Error:', error);
            Alert.alert('Error', 'Failed to get FCM token.');
        }
    };

    // ✅ Request Notification Permission
    const requestPermission = async () => {
        try {
            const authStatus = await messaging().requestPermission();
            const enabled =
                authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                authStatus === messaging.AuthorizationStatus.PROVISIONAL;

            if (enabled) {
                console.log('✅ Notification permission granted');
                setPermissionGranted(true);
                await createNotificationChannel();

                const fcmToken = await messaging().getToken();
                setToken(fcmToken);
                await registerDeviceToken(fcmToken);
            } else {
                setPermissionGranted(false);
                Alert.alert('Permission Denied', 'Please enable notifications to continue.');
            }
        } catch (error) {
            console.error('Permission Error:', error);
            Alert.alert('Error', 'Something went wrong while requesting permission.');
        }
    };

    const copyToClipboard = () => {
        if (token) {
            Clipboard.setString(token);
            Alert.alert('Copied', 'FCM token copied to clipboard!');
        } else {
            Alert.alert('Error', 'No token available to copy.');
        }
    };

    useEffect(() => {
        const initializeNotifications = async () => {
            try {
                // Create channel
                await createNotificationChannel();

                // Setup background handlers
                setupBackgroundHandler();
                setupBackgroundNotificationHandler();

                // Check current permission status
                const enabled = await messaging().hasPermission();
                if (enabled) {
                    setPermissionGranted(true);
                    await getFCMToken();
                }

                // Listen for foreground messages and actions
                const unsubscribeForeground = listenForForegroundNotifications();
                const unsubscribeActions = handleNotificationActions();

                // Listen for token refresh
                const unsubscribeTokenRefresh = messaging().onTokenRefresh((newToken) => {
                    console.log('🔄 Token refreshed:', newToken);
                    setToken(newToken);
                    registerDeviceToken(newToken);
                });

                return () => {
                    unsubscribeForeground();
                    unsubscribeActions();
                    unsubscribeTokenRefresh();
                };
            } catch (error) {
                console.error('Initialization error:', error);
            }
        };

        initializeNotifications();
    }, []);

    return (
        <LinearGradient colors={['#0C1B47', '#10235B']} style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scroll}>
                    {/* Logo */}
                    <Image
                        source={require('../../assets/images/logo2.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />

                    {/* Illustration */}
                    <Image
                        source={require('../../assets/images/logo.png')}
                        style={styles.illustration}
                        resizeMode="contain"
                    />

                    {/* Text Content */}
                    <Text style={styles.title}>
                        Blazing Fast {'\n'}
                        <Text style={styles.highlight}>Push Notifications</Text>
                    </Text>
                    <Text style={styles.subtitle}>Seamless & Reliable Delivery</Text>

                    <Text style={styles.description}>
                        Supercharge your engagement with YallaPush's Firebase-powered platform.
                        Deliver personalized push notifications at scale with 99.9% success rates,
                        automation, and real-time analytics.
                    </Text>

                    {/* Features */}
                    <View style={styles.featuresContainer}>
                        <View style={styles.featureCard}>
                            <Image
                                source={require('../../assets/images/credit.png')}
                                style={styles.icon}
                                resizeMode="contain"
                            />
                            <Text style={styles.featureTitle}>No Credit Card Required</Text>
                            <Text style={styles.featureText}>Start free without any payment setup.</Text>
                        </View>

                        <View style={styles.featureCard}>
                            <Image
                                source={require('../../assets/images/success.png')}
                                style={styles.icon}
                                resizeMode="contain"
                            />
                            <Text style={styles.featureTitle}>99.9% Delivery Success</Text>
                            <Text style={styles.featureText}>Reliable delivery across all devices.</Text>
                        </View>
                    </View>

                    {/* Token Display */}
                    {token ? (
                        <View style={styles.tokenContainer}>
                            <Text style={styles.tokenLabel}>Your FCM Token:</Text>
                            <Text style={styles.tokenText} numberOfLines={3}>
                                {token}
                            </Text>
                            <TouchableOpacity style={styles.copyBox} onPress={copyToClipboard}>
                                <Text style={styles.copyText}>Copy FCM Token</Text>
                            </TouchableOpacity>
                        </View>
                    ) : null}

                    {/* Buttons */}
                    {!permissionGranted ? (
                        <TouchableOpacity style={styles.allowButton} onPress={requestPermission}>
                            <Text style={styles.allowText}>Allow Notifications</Text>
                        </TouchableOpacity>
                    ) : loading ? (
                        <ActivityIndicator color="#FF8A00" style={{ marginTop: 25 }} />
                    ) : (
                        <Text style={styles.fetchingText}>
                            {token ? 'Ready to receive notifications!' : 'Setting up notifications...'}
                        </Text>
                    )}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    safeArea: { flex: 1 },
    scroll: {
        alignItems: 'center',
        padding: 20,
        paddingBottom: 50,
        minHeight: '100%'
    },
    logo: { width: 180, height: 60, marginVertical: 30 },
    illustration: { width: '90%', height: 220, marginVertical: 10 },
    title: {
        fontSize: 26,
        color: '#fff',
        fontWeight: '700',
        textAlign: 'center',
        marginTop: 10,
    },
    highlight: { color: '#FF8A00' },
    subtitle: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
        marginTop: 6
    },
    description: {
        color: '#C3C9E9',
        textAlign: 'center',
        marginTop: 10,
        fontSize: 14,
        lineHeight: 22,
        marginHorizontal: 10,
    },
    featuresContainer: {
        marginTop: 25,
        width: '100%',
        alignItems: 'center'
    },
    featureCard: {
        width: '90%',
        backgroundColor: '#142A63',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginBottom: 14,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    icon: { width: 40, height: 40, marginBottom: 10 },
    featureTitle: {
        color: '#FF8A00',
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 4,
    },
    featureText: {
        color: '#C3C9E9',
        fontSize: 13,
        textAlign: 'center'
    },
    tokenContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
    },
    tokenLabel: {
        color: '#FF8A00',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    tokenText: {
        color: '#C3C9E9',
        fontSize: 12,
        textAlign: 'center',
        backgroundColor: '#142A63',
        padding: 12,
        borderRadius: 8,
        width: '100%',
        marginBottom: 12,
    },
    allowButton: {
        backgroundColor: '#FF8A00',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 25,
        marginTop: 25,
    },
    allowText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16
    },
    copyBox: {
        borderColor: '#FF8A00',
        borderWidth: 1.5,
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 30,
    },
    copyText: {
        color: '#FF8A00',
        fontWeight: '600'
    },
    fetchingText: {
        color: '#C3C9E9',
        marginTop: 15,
        textAlign: 'center'
    },
});

export default HomeScreen;