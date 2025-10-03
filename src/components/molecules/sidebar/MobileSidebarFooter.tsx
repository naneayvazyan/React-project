import React from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTE_PATHS } from 'routes/consts';
import { useActions } from 'hooks';

import Icon from 'components/atoms/Icon';
import Button from 'components/atoms/Button';
import { useTranslation } from 'react-i18next';

export const MobileSidebarFooter: React.FC<{onSettingsClick: () => void}> = ({onSettingsClick}) => {
    const { signOutThunk } = useActions()
    const navigate = useNavigate()

    const handleSignOut = () => {
        signOutThunk();
        navigate(ROUTE_PATHS.SIGNIN, { replace: true });
    };
    const { t } = useTranslation()
    return (
        <div className='flex flex-col gap-3 w-full p-[30px]'>
            <div className='flex items-center gap-2 px-4 py-3'>
                <Icon name='User' color='#fff' />
                <p className='text-white text-lg'>{t('MyAccount')}</p>
            </div>
            <Button leftIcon='Stars' color='#fff' label={t('UpgradeSubscription')} onClick={onSettingsClick}/>
            <Button onClick={handleSignOut} leftIcon='LogOut' color='#fff' variant='transparent' label={t('LogOut')} />
        </div>
    );
};
