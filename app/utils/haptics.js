import * as Haptics from 'expo-haptics';


const fire = (fn) => {
    try {
        Promise.resolve(fn()).catch(() => {});
    } catch (e) {
        // ignorar
    }
};

export const haptics = {
    light: () => fire(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
    medium: () => fire(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
    selection: () => fire(() => Haptics.selectionAsync()),
    success: () => fire(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
};