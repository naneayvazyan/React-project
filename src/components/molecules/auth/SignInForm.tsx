import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useRouteTranslation } from 'hooks';
import { VALIDATION } from 'utils/validation';
import { useActions } from 'hooks/useActions';
import { ROUTE_PATHS } from 'routes/consts';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';

import Button from 'components/atoms/Button';
import Input from 'components/atoms/Input';

import { ISignIn } from 'types';
import { useTranslation } from 'react-i18next';

const SignInForm: React.FC = () => {
    const navigate = useNavigate();
    const { resetAuth } = useActions();
    const t = useRouteTranslation();
    const { t: t1 } = useTranslation();
    const [form, setForm] = useState<ISignIn>({
        email: '',
        password: '',
    });

    const [error, setError] = useState('');

    const { signIn } = useActions();
    const { isSuccess, isLoading, isError, message } = useAppSelector(auth.signIn);

    useEffect(() => {
        if (isSuccess) {
            navigate(ROUTE_PATHS.DASHBOARD, { replace: true });
        }

        if (isError && message) {
            setError(message);
            resetAuth({ key: 'signIn' });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess, isError]);

    const handleChange = (field: keyof ISignIn) => (value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        const { error: joiError } = VALIDATION.SIGN_IN.validate(form, { abortEarly: false });

        if (joiError) {
            const messages = joiError.details.map((detail) => detail.message).join('\n');
            setError(messages);
            return;
        }

        setError('');
        signIn(form);
    };

    const handleGoogleLogin = () => {
        window.location.href = `${process.env.REACT_APP_BE_BASE_URL}/auth/google`;
    };

    return (
        <div className='w-full h-full flex flex-col gap-[30px] relative z-[5] max-sm:gap-[20px]'>
            <h1 className='text-[32px] text-center text-white'>{t('SignIn')}</h1>
            <div className='flex flex-col gap-5'>
                <Input onChange={handleChange('email')} leftIcon='Email' placeholder={t('Email')} />
                <Input
                    onChange={handleChange('password')}
                    leftIcon='Lock'
                    placeholder={t('Password')}
                    type='password'
                />
                {error && <p className='text-red-500 text-sm text-center'>{t1(error)}</p>}
                <Button
                    label={t('SignIn')}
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
                        label={t('SignInWithGoogle')}
                        onClick={handleGoogleLogin}
                        className='justify-center'
                        leftIcon='Google'
                    />
                </div>

                <div className='flex items-center justify-center text-gray-450 text-xs'>
                    <p>
                        {t('DontHaveAnAccount')}{' '}
                        <Link to='/signUp' className='text-green-450'>
                            {t('SignUp')}
                        </Link>
                    </p>
                </div>

                <div className='flex items-center justify-center gap-4 text-gray-450 text-xs'>
                    <Link
                        to={ROUTE_PATHS.PRIVACY_POLICY}
                        className='text-green-450 hover:underline'
                    >
                        {t('PrivacyPolicy')}
                    </Link>
                    <span>•</span>
                    <Link
                        to={ROUTE_PATHS.TERMS_AND_CONDITIONS}
                        className='text-green-450 hover:underline'
                    >
                        {t('TermsAndConditions')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignInForm;
