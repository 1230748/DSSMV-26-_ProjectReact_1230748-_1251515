import { useEffect, useRef } from 'react';
import { Accelerometer } from 'expo-sensors';

const SHAKE_THRESHOLD = 1.8; // em "g"; em repouso o valor ronda 1.0
const COOLDOWN_MS = 1000;    // evita disparos repetidos
const UPDATE_INTERVAL_MS = 100;

// Chama onShake quando o telemóvel é abanado. "enabled" permite desligar (ex.: ecrã fora de foco).
export function useShake(onShake, enabled = true) {
    const callbackRef = useRef(onShake);
    const lastShakeRef = useRef(0);

    // guarda sempre a versão mais recente da função, sem voltar a subscrever o sensor
    useEffect(() => {
        callbackRef.current = onShake;
    });

    useEffect(() => {
        if (!enabled) {
            return undefined;
        }
        Accelerometer.setUpdateInterval(UPDATE_INTERVAL_MS);
        const subscription = Accelerometer.addListener(({ x, y, z }) => {
            const force = Math.sqrt(x * x + y * y + z * z);
            const now = Date.now();
            if (force > SHAKE_THRESHOLD && now - lastShakeRef.current > COOLDOWN_MS) {
                lastShakeRef.current = now;
                callbackRef.current();
            }
        });
        return () => subscription.remove();
    }, [enabled]);
}