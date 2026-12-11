import { useEffect, useRef } from 'react';
import RNShake from 'react-native-shake';

// Chama onShake quando o telemóvel é abanado. "enabled" permite desligar (ex.: ecrã fora de foco).
export function useShake(onShake, enabled = true) {
    const callbackRef = useRef(onShake);

    // guarda sempre a versão mais recente da função, sem voltar a subscrever o sensor
    useEffect(() => {
        callbackRef.current = onShake;
    });

    useEffect(() => {
        if (!enabled) {
            return undefined;
        }
        const subscription = RNShake.addListener(() => callbackRef.current());
        return () => subscription.remove();
    }, [enabled]);
}