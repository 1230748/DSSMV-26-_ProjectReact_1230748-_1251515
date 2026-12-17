import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Alert, Button, Text, View, ActivityIndicator } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import LoginScreen from '../screens/LoginScreen';
import SearchScreen from '../screens/SearchScreen';
import BacklogScreen from '../screens/BacklogScreen';
import TodayScreen from '../screens/TodayScreen';
import GameDetailScreen from '../screens/GameDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
    const { user, logout } = useAuth();

    const confirmLogout = () => {
        Alert.alert('Terminar sessão', 'Queres mesmo sair?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Sair', style: 'destructive', onPress: logout },
        ]);
    };

    return (
        <Tab.Navigator
            screenOptions={{
                headerLeft: () => (user ? <Text style={{ marginLeft: 16, fontWeight: 'bold' }}>{user.username}</Text> : null),
                headerRight: () => <Button title="Sair" onPress={confirmLogout} />,
            }}
        >
            <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Jogos' }} />
            <Tab.Screen name="Backlog" component={BacklogScreen} options={{ title: 'Backlog' }} />
            <Tab.Screen name="Today" component={TodayScreen} options={{ title: 'Hoje' }} />
        </Tab.Navigator>
    );
};


const AppNavigator = () => {
    const { token, restoring, restoreSession } = useAuth();

    useEffect(() => {
        restoreSession();
    }, []);

    if (restoring) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator>
                {token === null ? (
                    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                ) : (
                    <>
                        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
                        <Stack.Screen name="GameDetail" component={GameDetailScreen} options={{ title: 'Jogo' }} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;