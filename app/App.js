import React from 'react';
import { Provider } from 'react-redux';
import store from './store/Store';
import AppNavigator from './navigation/AppNavigator';
import { setUnauthorizedHandler } from './service/Service';
import { clearSession } from './service/Storage';
import { logout } from './store/actions/AuthActions';

// token expirado -> limpa a sessão guardada e volta ao login
setUnauthorizedHandler(() => {
    clearSession();
    store.dispatch(logout());
});

const App = () => {
    return (
        <Provider store={store}>
            <AppNavigator />
        </Provider>
    );
};

export default App;