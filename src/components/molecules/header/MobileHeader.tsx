import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    useGetUserNotificationsQuery,
    useUpdateNotificationsMutation,
} from 'store/notifications/notifications';
import { useOutsideClick, useWebSocket } from 'hooks';
import { isEmpty } from 'utils';

import Icon from 'components/atoms/Icon';
import Logo from 'components/atoms/Logo';
import { INotification } from 'store/notifications/notificationsType';

const baseWsUrl = process.env.REACT_APP_WS_BASE_URL;

interface IMobileLayout {
    setIsOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MobileHeader: React.FC<IMobileLayout> = ({ setIsOpenSidebar }) => {
    return (
        <div className='bg-blue-900 w-full flex fixed top-0 z-20 items-center h-[70px] justify-between px-[30px]'>
            <div className='flex items-center gap-[18px]'>
                <Logo imageName="logoText" height={40} width={150} />
            </div>
            <div className='flex items-center gap-[20px]'>
                {/* <Icon name='Help' color='#fff' /> */}
                <Notifications />
                <Icon name='Menu' color='#fff' onClick={() => setIsOpenSidebar((prev) => !prev)} />
            </div>
        </div>
    );
};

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
                    size='20'
                    className={`${!isEmpty(notifications) ? 'cursor-pointer' : 'cursor-default'}`}
                    onClick={openNotificationsBlock}
                />
                {unreadNotificationsCount > 0 && (
                    <div className='bg-red-500 text-white text-[8px] font-bold rounded-full absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center animate-pulse'>
                        {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                    </div>
                )}
            </div>

            {isOpenNotificationsBlock && (
                <div className='absolute right-0 top-[50px] rounded-[8px] bg-neutral-900 border border-neutral-800 shadow-xl z-[99999] rtl:right-auto rtl:left-0 min-w-[240px] max-w-[280px]'>

                    <div className='max-h-[200px] overflow-y-auto'>
                        {isLoading ? (
                            <div className='p-2 text-center'>
                                <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-green-450 mx-auto'></div>
                                <p className='text-neutral-400 text-xs mt-2'>
                                    {t('Loading notifications...')}
                                </p>
                            </div>
                        ) : error ? (
                            <div className='p-2 text-center'>
                                <p className='text-red-400 text-xs'>
                                    {t('Failed to load notifications')}
                                </p>
                            </div>
                        ) : isEmpty(notifications) ? (
                            <div className='p-2 text-center'>
                                <Icon name='Bell' color='#666' size='24' className='mx-auto mb-2' />
                                <p className='text-neutral-400 text-xs'>
                                    {t('No notifications yet')}
                                </p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`p-2 border-b border-neutral-800 hover:bg-neutral-800 transition-colors cursor-pointer ${
                                        !notification.read ? 'bg-neutral-800/50' : ''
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
                                    <div className='flex items-start gap-2'>
                                        <div
                                            className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                                                !notification.read
                                                    ? 'bg-green-450'
                                                    : 'bg-neutral-600'
                                            }`}
                                        />
                                        <div className='flex-1 min-w-0'>
                                            <p className='text-white text-xs font-medium truncate'>
                                                {notification.file?.name || notification.message}
                                            </p>
                                            <p className='text-neutral-400 text-[10px] mt-1 line-clamp-2'>
                                                {notification.message}
                                            </p>
                                            <p className='text-neutral-500 text-[10px] mt-1.5'>
                                                {formatNotificationTime(notification.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    {!isEmpty(notifications) && (
                        <div className='px-2 py-1 border-t border-neutral-800'>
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
                                className='text-green-450 text-xs hover:text-green-350 transition-colors'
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
