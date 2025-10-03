import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useRouteTranslation } from 'hooks';
import { VALIDATION } from 'utils/validation';
import { useActions } from 'hooks/useActions';
import { ROUTE_PATHS } from 'routes/consts';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';

import EmailVerificationSent from 'components/molecules/auth/EmailVerificationSent';
import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { ISignUp } from '@/store/auth/authType';
import { useTranslation } from 'react-i18next';

const SignUpForm: React.FC = () => {
    const [form, setForm] = useState<ISignUp>({
        name: '',
        surname: '',
        email: '',
        phoneNumber: '',
        password: '',
    });
    const [error, setError] = useState<string>('');
    const t = useRouteTranslation();
    const { t: t1 } = useTranslation();

    const { signUp, resetAuth } = useActions();
    const { isLoading, isSuccess, isError, message } = useAppSelector(auth.signUp);

    useEffect(() => {
        if (isError && message) {
            setError(message);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isError]);

    const handleChange = (field: keyof typeof form) => (value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        const { error: joiError } = VALIDATION.SIGN_UP.validate(form, { abortEarly: false });

        if (joiError) {
            const messages = joiError.details.map((detail) => detail.message).join('\n');
            setError(messages);
            return;
        }

        setError('');
        resetAuth({ key: 'signUp' });
        signUp(form);
    };

    const handleGoogleLogin = () => {
        window.location.href = `${process.env.REACT_APP_BE_BASE_URL}/auth/google`;
    };

    return (
        <>
            {isSuccess ? (
                <EmailVerificationSent />
            ) : (
                <div className='w-full h-full flex flex-col gap-[30px] relative z-[5] max-sm:gap-[20px]'>
                    <h1 className='text-[32px] text-center text-white'>{t('SignUp')}</h1>
                    <div className='flex flex-col gap-5'>
                        <div className='flex gap-4 max-sm:flex-col'>
                            <Input
                                value={form.name}
                                onChange={handleChange('name')}
                                leftIcon='User'
                                placeholder={t('Name')}
                                className='w-1/2 max-sm:w-full'
                            />
                            <Input
                                value={form.surname}
                                onChange={handleChange('surname')}
                                placeholder={t('Surname')}
                                className='w-1/2 max-sm:w-full max-sm:h-[42px]'
                            />
                        </div>
                        <Input
                            value={form.email}
                            onChange={handleChange('email')}
                            leftIcon='Email'
                            placeholder={t('Email')}
                        />
                        <Input
                            value={form.phoneNumber}
                            onChange={handleChange('phoneNumber')}
                            leftIcon='Phone'
                            placeholder={t('Phone')}
                        />
                        <Input
                            value={form.password}
                            onChange={handleChange('password')}
                            leftIcon='Lock'
                            placeholder={t('Password')}
                            type='password'
                        />
                        {error && <p className='text-red-500 text-sm text-center'>{t1(error)}</p>}
                        <Button
                            label={t('SignUp')}
                            disabled={isLoading}
                            onClick={handleSubmit}
                            className='justify-center'
                        />

                        <div className='flex items-center justify-center my-2'>
                            <div className='border-t border-gray-450 flex-grow'></div>
                            <span className='mx-4 text-gray-450 text-xs'>{t('or')}</span>
                            <div className='border-t border-gray-450 flex-grow'></div>
                        </div>

                        <div className='flex justify-center'>
                            <Button
                                label={t('SignUpWithGoogle')}
                                onClick={handleGoogleLogin}
                                className='justify-center'
                                leftIcon='Google'
                            />
                        </div>

                        <div className='flex items-center justify-center text-gray-450 text-xs'>
                            <p>
                                {t('AlreadyHaveAnAccount')}{' '}
                                <Link to='/login' className='text-green-450'>
                                    {t('SignIn')}
                                </Link>
                            </p>
                        </div>
                        
                        <div className='flex items-center justify-center gap-4 text-gray-450 text-xs'>
                            <Link to={ROUTE_PATHS.PRIVACY_POLICY} className='text-green-450 hover:underline'>
                                {t('PrivacyPolicy')}
                            </Link>
                            <span>•</span>
                            <Link to={ROUTE_PATHS.TERMS_AND_CONDITIONS} className='text-green-450 hover:underline'>
                                {t('TermsAndConditions')}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SignUpForm;
