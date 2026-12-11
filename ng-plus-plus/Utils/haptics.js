import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = { enableVibrateFallback: true, ignoreAndroidSystemSettings: false };

const fire = (type) => {
    try {
        ReactNativeHapticFeedback.trigger(type, options);
    } catch (e) {
        // dispositivos sem motor háptico: ignorar
    }
};

export const haptics = {
    light: () => fire('impactLight'),
    medium: () => fire('impactMedium'),
    selection: () => fire('selection'),
    success: () => fire('notificationSuccess'),
};