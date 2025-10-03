import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import {
    useGetUserNotificationsQuery,
    useUpdateNotificationsMutation,
} from 'store/notifications/notifications';
import { useActions, useOutsideClick, useWebSocket } from 'hooks';
import { ROUTE_PATHS } from 'routes/consts';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';
import { isEmpty } from 'utils';

import LanguageSwitcher from '../LanguageSwitcher';
import { Icon, Button } from 'components';

import { INotification } from 'store/notifications/notificationsType';

const baseWsUrl = process.env.REACT_APP_WS_BASE_URL;

const Header: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <div className='w-full bg-blue-900 h-20 flex items-center justify-end gap-[30px] fixed top-0 left-0 z-[20] px-[30px] py-5 border-b border-b-neutral-925'>
            <div className='flex items-center gap-[30px]'>
                <Button
                    label={t('UpgradeSubsctibtion')}
                    leftIcon='Stars'
                    color='#fff'
                    className='w-max !py-2 px-3'
                    onClick={() => navigate(ROUTE_PATHS.SETTINGS, { state: { tab: 'Billing' } })}
                />
                <LanguageSwitcher />
                <Notifications />
                <Actions />
            </div>
        </div>
    );
};

export default Header;

const Notifications = () => {
    const notificationsBlockRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();

    const { socketRef, isConnected } = useWebSocket(baseWsUrl!, true);
    const [isOpenNotificationsBlock, setIsOpenNotificationsBlock] = useState(false);
    const [notifications, setNotifications] = useState<INotification[]>([]);
    const [unreadNotificationsCount, setUnreadNotificationsCount] = useState<number>(0);

    const [updateNotifications, { isSuccess }] = useUpdateNotificationsMutation();
    const { data: apiNotifications, isLoading, error } = useGetUserNotificationsQuery();

    useOutsideClick(notificationsBlockRef, () => setIsOpenNotificationsBlock(false));

    useEffect(() => {
        if (apiNotifications) {
            setNotifications(apiNotifications);
            const unreadCount = apiNotifications.filter(
                (notification) => !notification.read,
            ).length;
            setUnreadNotificationsCount(unreadCount);
        }
    }, [apiNotifications]);

    useEffect(() => {
        if (isConnected && socketRef.current) {
            const handleNewNotification = (data: INotification) => {
                setNotifications((prev) => {
                    const newNotifications = [data, ...prev];
                    return newNotifications;
                });

                setUnreadNotificationsCount((prev) => {
                    const newCount = prev + 1;
                    return newCount;
                });
            };
            socketRef.current.on('notification', handleNewNotification);
            socketRef.current.on('new-notification', handleNewNotification);
            socketRef.current.on('user-notification', handleNewNotification);

            return () => {
                socketRef.current?.off('notification', handleNewNotification);
                socketRef.current?.off('new-notification', handleNewNotification);
                socketRef.current?.off('user-notification', handleNewNotification);
            };
        }
    }, [isConnected, socketRef]);

    useEffect(() => {
        if (isSuccess) {
            // Don't automatically mark all notifications as read
            // The API response should handle the state update
            // We'll rely on the API data to reflect the correct read status
        }
    }, [isSuccess]);

    const openNotificationsBlock = async () => {
        if (isEmpty(notifications)) return;
        setIsOpenNotificationsBlock(!isOpenNotificationsBlock);
    };

    const formatNotificationTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
        return `${Math.floor(diffInMinutes / 1440)}d ago`;
    };


    return (
        <div ref={notificationsBlockRef} className='relative cursor-pointer'>
            <div className='relative'>
                <Icon
                    name='Bell'
                    color='#fff'
                    size='24'
                    className={`${!isEmpty(notifications) ? 'cursor-pointer' : 'cursor-default'}`}
                    onClick={openNotificationsBlock}
                />
                {unreadNotificationsCount > 0 && (
                    <div className='bg-red-500 text-white text-[10px] font-bold rounded-full absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center animate-pulse'>
                        {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                    </div>
                )}
                {/* WebSocket Status Indicator */}
                {/* <div className={`w-2 h-2 rounded-full absolute -bottom-1 -right-1 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} 
                     title={`WebSocket: ${isConnected ? 'Connected' : 'Disconnected'}`} /> */}
            </div>

            {isOpenNotificationsBlock && (
                <div className='absolute right-0 top-[60px] rounded-[12px] bg-neutral-900 border border-neutral-800 shadow-xl z-[99999] rtl:right-auto rtl:left-0 min-w-[320px] max-w-[400px]'>

                    <div className='max-h-[400px] overflow-y-auto'>
                        {isLoading ? (
                            <div className='p-4 text-center'>
                                <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-green-450 mx-auto'></div>
                                <p className='text-neutral-400 text-sm mt-2'>
                                    {t('Loading notifications...')}
                                </p>
                            </div>
                        ) : error ? (
                            <div className='p-4 text-center'>
                                <p className='text-red-400 text-sm'>
                                    {t('Failed to load notifications')}
                                </p>
                            </div>
                        ) : isEmpty(notifications) ? (
                            <div className='p-4 text-center'>
                                <Icon name='Bell' color='#666' size='32' className='mx-auto mb-2' />
                                <p className='text-neutral-400 text-sm'>
                                    {t('No notifications yet')}
                                </p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`p-4 border-b border-neutral-800 hover:bg-neutral-800 transition-colors cursor-pointer ${!notification.read ? 'bg-neutral-800/50' : ''
                                        }`}
                                    onClick={() => {
                                        if (!notification.read) {
                                            setNotifications((prevState) => {
                                                return prevState.map((n) =>
                                                    n.id === notification.id
                                                        ? { ...n, read: true }
                                                        : n
                                                );
                                            });
                                            setUnreadNotificationsCount((prev) => Math.max(0, prev - 1));
                                            updateNotifications([notification.id]);
                                        }
                                    }}
                                >
                                    <div className='flex items-start gap-3'>
                                        <div
                                            className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${!notification.read
                                                    ? 'bg-green-450'
                                                    : 'bg-neutral-600'
                                                }`}
                                        />
                                        <div className='flex-1 min-w-0'>
                                            <p className='text-white text-sm font-medium truncate'>
                                                {notification.file?.name || notification.message}
                                            </p>
                                            <p className='text-neutral-400 text-xs mt-1 line-clamp-2'>
                                                {notification.message}
                                            </p>
                                            <p className='text-neutral-500 text-xs mt-2'>
                                                {formatNotificationTime(notification.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    {!isEmpty(notifications) && (
                        <div className='p-3 border-t border-neutral-800'>
                            <button
                                onClick={() => {
                                    setNotifications((prevState) => {
                                        return prevState.map((notification) => ({
                                            ...notification,
                                            read: true,
                                        }));
                                    });
                                    setUnreadNotificationsCount(0);
                                    const allIds = notifications.map((n) => n.id);
                                    updateNotifications(allIds);
                                }}
                                className='text-green-450 text-sm hover:text-green-350 transition-colors'
                            >
                                {t('Mark all as read')}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const Actions = () => {
    const iconRef = useRef<HTMLDivElement>(null);
    const actionsBlockRef = useRef<HTMLDivElement | null>(null);
    const { data } = useAppSelector(auth.user);
    const navigate = useNavigate();
    const { t } = useTranslation();

    const { signOutThunk } = useActions();

    const [isOpenActionsBlock, setIsOpenActionsBlock] = useState(false);

    const handleSignOut = () => {
        signOutThunk();
        navigate(ROUTE_PATHS.SIGNIN, { replace: true });
    };

    useOutsideClick(actionsBlockRef, () => setIsOpenActionsBlock(false));

    return (
        <div
            ref={actionsBlockRef}
            className='flex items-center gap-[16px] relative cursor-pointer'
            onClick={() => setIsOpenActionsBlock((prev) => !prev)}
        >
            <div className='w-10 h-10 rounded-3xl flex items-center justify-center bg-neutral-925'>
                <Icon name='User' color='#fff' />
            </div>
            <div>
                <div className='flex gap-[6px] items-center'>
                    <h2 className='text-white text-[20px]'>{data?.name}</h2>
                    <div className='bg-neutral-925 p-[10px] py-[3px] rounded-[41px]'>
                        <p className='text-xs text-white'>{data?.Subscriptions[0].package.name}</p>
                    </div>
                </div>
                <p className='text-xs text-gray-450'>{data?.email}</p>
            </div>
            <div ref={iconRef}>
                <Icon name='ArrowDown' color='#fff' className='cursor-pointer' />
            </div>

            {isOpenActionsBlock && (
                <div className='h-[120px] w-[250px] p-2 absolute right-0 top-[60px] rounded-[8px] bg-gray-950 flex flex-col gap-2 z-[99999] rtl:right-auto rtl:left-0'>
                    <div
                        className='flex py-3 px-4 gap-2 w-full cursor-pointer'
                        onClick={() => {
                            setIsOpenActionsBlock(false);
                            navigate(ROUTE_PATHS.SETTINGS, { state: { tab: 'General' } });
                        }}
                    >
                        <Icon name='User' color='#fff' />
                        <span className='text-white text-lg'>{t('MyAccount')}</span>
                    </div>
                    <button
                        onClick={() => {
                            setIsOpenActionsBlock(false);
                            handleSignOut();
                        }}
                        className='flex py-3 px-4 gap-2 w-full cursor-pointer rounded-[8px] border border-neutral-950'
                    >
                        <Icon name='LogOut' color='#fff' />
                        <span className='text-white text-lg'>{t('LogOut')}</span>
                    </button>
                </div>
            )}
        </div>
    );
};
