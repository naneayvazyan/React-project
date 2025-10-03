import React, { useState, useEffect } from 'react';
import { IconName } from 'assets/icons';
import Input from '../atoms/Input';
import { useRouteTranslation } from 'hooks';
import { VALIDATION } from 'utils/validation';

interface SettingsGeneralProps {
    email: string;
    phone: string;
    isVerified: boolean;
    onPasswordChange?: (passwords: { current: string; new: string; valid: boolean }) => void;
}

const SettingsGeneral: React.FC<SettingsGeneralProps> = ({
    email,
    phone,
    isVerified,
    onPasswordChange,
}) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const t = useRouteTranslation();

    useEffect(() => {
        if (onPasswordChange) {
            // Use the same validation as SIGN_IN for password
            const { error } = VALIDATION.SIGN_IN.validate({
                email: 'test@email.com',
                password: newPassword,
            });
            onPasswordChange({
                current: currentPassword,
                new: newPassword,
                valid: !error && currentPassword.length > 0 && newPassword.length > 0,
            });
        }
    }, [currentPassword, newPassword, onPasswordChange]);

    const handleChange = (fieldName: string) => (value: string) => {
        if (fieldName === 'CurrentPassword') setCurrentPassword(value);
        if (fieldName === 'NewPassword') setNewPassword(value);
    };

    return (
        <div className='flex flex-col w-full'>
            {/* Email (read-only) */}
            <div className='flex items-center px-4 py-5 w-full border-b border-[#212024] max-md:flex-col max-md:items-start max-md:gap-1'>
                <span className='w-[300px] text-white'>{t('Email')}</span>
                <div className='flex items-center w-full max-w-[465px] text-white'>
                    <span className='mr-2'>
                        {/* You may want to use your Icon component here if desired */}
                    </span>
                    {email}
                </div>
            </div>
            {/* Phone (read-only) */}
            <div className='flex items-center px-4 py-5 w-full border-b border-[#212024] max-md:flex-col max-md:items-start max-md:gap-1'>
                <span className='w-[300px] text-white'>{t('Phone')}</span>
                <div className='flex items-center w-full max-w-[465px] text-white'>
                    <span className='mr-2'>
                        {/* You may want to use your Icon component here if desired */}
                    </span>
                    {phone}
                </div>
            </div>
            {/* Password fields (editable) */}
            {isVerified &&
                [
                    {
                        name: 'CurrentPassword',
                        type: 'password' as const,
                        icon: 'Lock' as IconName,
                    },
                    { name: 'NewPassword', type: 'password' as const, icon: 'Lock' as IconName },
                ].map(({ name, type, icon }, index) => (
                    <div
                        key={name}
                        className={`flex items-center px-4 py-5 w-full ${
                            index !== 1 ? 'border-b border-[#212024]' : ''
                        } max-md:flex-col max-md:items-start max-md:gap-1`}
                    >
                        <span className='w-[300px] text-white'>{t(name)}</span>
                        <Input
                            onChange={handleChange(name)}
                            leftIcon={icon}
                            type={type}
                            placeholder={t(name)}
                            className='w-full max-w-[465px]'
                            value={
                                name === 'CurrentPassword'
                                    ? currentPassword
                                    : name === 'NewPassword'
                                    ? newPassword
                                    : undefined
                            }
                        />
                    </div>
                ))}
        </div>
    );
};

export default SettingsGeneral;
