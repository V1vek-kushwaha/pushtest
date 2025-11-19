import notifee, {
    AndroidImportance,
    AndroidStyle,
    EventType,
} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';

export const initializeNotifications = async () => {
    // Channel
    await notifee.createChannel({
        id: 'default',
        name: 'Default Notifications',
        importance: AndroidImportance.HIGH,
    });

    // Foreground
    messaging().onMessage(async (remoteMessage) => {
        await displayRichNotification(remoteMessage);
    });

    // Background
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
        await displayRichNotification(remoteMessage);
    });

    // Click Actions
    notifee.onForegroundEvent(({ type, detail }) => {
        if (type === EventType.ACTION_PRESS && detail?.notification?.data?.url) {
            Linking.openURL(detail.notification.data.url);
        }

        if (type === EventType.PRESS && detail?.notification?.data?.url) {
            Linking.openURL(detail.notification.data.url);
        }
    });
};

export const displayRichNotification = async (remoteMessage) => {
    try {
        const { data, notification } = remoteMessage;

        const title = data?.title || notification?.title;
        const body = data?.body || notification?.body;

        const options = {
            title,
            body,
            android: {
                channelId: 'default',
                smallIcon: 'ic_launcher',
                importance: AndroidImportance.HIGH,
                pressAction: { id: 'default' },
            },
            data: {},
        };

        // 🖼️ Image Notification
        if (data?.image || data?.thumbnail) {
            options.android.style = {
                type: AndroidStyle.BIGPICTURE,
                picture: data.image || data.thumbnail,
            };
        }

        // 🎥 Video Notification
        if (data?.type === 'video') {
            options.android.actions = [
                {
                    title: data.cta_title || 'Watch Now',
                    pressAction: { id: 'watch-video' },
                },
            ];
            options.data.url = data.cta_url || data.video_url;
        }

        // 🌐 HTML Notification
        if (data?.type === 'html') {
            options.android.actions = [
                {
                    title: data.cta_title || 'Open',
                    pressAction: { id: 'open-html' },
                },
            ];
            options.data.url = data.html_url || data.cta_url;
        }

        await notifee.displayNotification(options);
    } catch (err) {
        console.log('NOTIF ERROR:', err);
    }
};
