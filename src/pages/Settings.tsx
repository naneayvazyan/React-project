import React, { useState, useCallback, useEffect } from 'react';
import SettingsTabs from 'components/molecules/SettingsTabs';
import SettingsGeneral from 'components/organismes/SettingsGeneral';
import SettingsBilling from 'components/organismes/SettingsBilling';
import { Button } from 'components';
import { changePassword } from 'store/auth/authService';
import toast from 'react-hot-toast';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import { useAppSelector } from 'store';
import { auth } from 'store/auth/selector';
import { useRouteTranslation } from 'hooks';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Settings: React.FC = () => {
    const location = useLocation();
    const state = location.state as { tab: 'General' | 'Billing' };
    const { data: user } = useAppSelector(auth.user);
    const [activeTab, setActiveTab] = useState<'General' | 'Billing'>('General');
    const [passwordValid, setPasswordValid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [passwords, setPasswords] = useState<{ current: string; new: string }>({
        current: '',
        new: '',
    });
    const { t: t1 } = useTranslation();
    const [showSuccess, setShowSuccess] = useState(false);
    const t = useRouteTranslation();
    const handlePasswordChange = useCallback(
        (data: { current: string; new: string; valid: boolean }) => {
            setPasswordValid(data.valid);
            setPasswords({ current: data.current, new: data.new });
        },
        [],
    );

    const handleSave = async () => {
        if (activeTab === 'General' && passwordValid) {
            setIsLoading(true);
            changePassword({
                previousPassword: passwords.current,
                newPassword: passwords.new,
            })
                .then((data) => {
                    if (data.code === 200) {
                        setShowSuccess(true);
                        toast.success(t1(SUCCESS_MESSAGES.PASSWORD_CHANGED));
                        setTimeout(() => setShowSuccess(false), 2000);
                    } else {
                        setError(data.response.data.message);
                        setTimeout(() => setError(''), 2000);
                    }
                })
                .catch((e) => {
                    setError(e.message);
                })
                .finally(() => setIsLoading(false));
        }
    };
    useEffect(() => {
        if (state?.tab) {
            setActiveTab(state?.tab as 'General' | 'Billing');
        }
    }, [state?.tab]);
    const renderStep = () => {
        switch (activeTab) {
            case 'General':
                return (
                    <SettingsGeneral
                        email={user?.email || ''}
                        phone={user?.phoneNumber || ''}
                        isVerified={user?.isVerified || false}
                        onPasswordChange={handlePasswordChange}
                    />
                );
            case 'Billing':
                return <SettingsBilling />;
            default:
                return null;
        }
    };
    return (
        <div className='pageContainer'>
            <h1 className='text-white text-2xl py-[10px]'>{t('Settings')}</h1>
            <div className='flex flex-col gap-[30px]'>
                <div className='flex justify-between items-center relative'>
                    <SettingsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                    {activeTab === 'General' && (
                        <Button
                            label={
                                isLoading ? t('Saving...') : showSuccess ? t('Saved!') : t('Save')
                            }
                            isLoading={isLoading}
                            rightIcon='Done'
                            className='!w-[100px] !absolute right-0 rtl:right-auto rtl:left-0 max-sm:top-20'
                            disabled={activeTab === 'General' ? !passwordValid || isLoading : false}
                            onClick={handleSave}
                        />
                    )}
                </div>
                {renderStep()}
                {error && (
                    <div className='text-red-500 text-sm text-center'>
                        {error || 'Failed to change password.'}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Settings;
