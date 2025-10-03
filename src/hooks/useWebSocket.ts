import { useEffect, useRef, useState } from 'react';
import { io,Socket } from 'socket.io-client';

import { useAuth } from 'hooks/useAuth';

export const useWebSocket = (url: string, isAuth: boolean) => {
    const { token } = useAuth();
    const socketRef = useRef<Socket | null>(null)

    const [messages, setMessages] = useState<string[]>([]);
    const [isConnected, setIsConnected] = useState(false);

    const isValidUrl = (urlString: string): boolean => {
        try {
            new URL(urlString);
            return true;
        } catch (_) {
            return false;
        }
    };

    useEffect(() => {
        const socket = io(url, {
            ...(isAuth && {
                auth: { token },
            }),
        });

        if (!isValidUrl(url)) {
            return;
        }

        const handleConnect = () => {
            setIsConnected(true);
            socketRef.current = socket;
        };

        const handleDisconnect = () => {
            setIsConnected(false);
        };

        const handleConnectError = (err: Error) => {
            console.error('WebSocket error', err);
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);
        socket.on('connect_error', handleConnectError);

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
            socket.off('connect_error', handleConnectError);
            socket.disconnect()
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url]);

    return { messages, setMessages, isConnected ,socketRef };
};