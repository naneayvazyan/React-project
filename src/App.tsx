import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import { Toaster } from 'react-hot-toast';

import { RoutesWrapper } from './routes';
import { AxiosInterceptor } from './config/axiosApi';
import i18n from 'i18n';
import { store } from './store';

import './styles/App.css';

function App() {
    useEffect(() => {
        const savedLang = localStorage.getItem('language') || 'en';
        i18n.changeLanguage(savedLang);
        document.documentElement.setAttribute('dir', savedLang === 'he' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', savedLang);
    }, []);
    return (
        <Provider store={store}>
            <BrowserRouter>
                <AxiosInterceptor>
                    <RoutesWrapper />
                </AxiosInterceptor>
            </BrowserRouter>
            <Toaster
                position="top-right"
                reverseOrder={false}
            />
        </Provider>
    );
}

export default App;
