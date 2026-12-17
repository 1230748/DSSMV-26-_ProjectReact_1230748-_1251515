import { useEffect } from 'react';
import { Alert } from 'react-native';


export function useErrorAlert(error, onClear) {
    useEffect(() => {
        if (error) {
            Alert.alert('Ups', error);
            onClear();
        }
    }, [error]);
}