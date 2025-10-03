import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconName } from 'assets/icons';
import Button from 'components/atoms/Button';
import Icon from 'components/atoms/Icon';
import { ROUTE_PATHS } from 'routes/consts';

const PaymentSuccess: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate(ROUTE_PATHS.DASHBOARD, { replace: true });
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigate]);

    const handleGoToDashboard = () => {
        navigate(ROUTE_PATHS.DASHBOARD, { replace: true });
    };

    const statusConfig = {
        iconName: 'Success',
        iconColor: '#056335',
        titleText: 'Payment Successful',
        subtitleText: 'Your subscription has been activated successfully',
        paddingY: 'pt-[46px] pb-[36px]',
    };

    return (
        <div className='w-full h-screen bg-neutral-900 relative flex flex-col gap-[90px] items-center justify-center max-sm:gap-[30px]'>
            <div className='max-w-[600px] max-sm:w-[90%] relative z-[5] border border-neutral-975 rounded-[20px] px-5 py-[30px] pb-[41px]'>
                <Icon
                    name={'ShadowSmall'}
                    size='100%'
                    className='absolute top-0 left-0 w-full z-[1]'
                />
                <div
                    className={`w-full h-full flex flex-col relative z-[5] px-[70px] ${statusConfig.paddingY} max-sm:px-[30px]`}
                >
                    <div className='flex flex-col gap-10 items-center'>
                        <div className='flex items-center justify-center gap-2 rounded-xl w-24 h-24 bg-[#46464621]'>
                            <Icon
                                name={statusConfig.iconName as IconName}
                                size='80px'
                                color={statusConfig.iconColor}
                            />
                        </div>
                        <div className='flex flex-col gap-4 items-center'>
                            <h2 className='text-white text-3xl max-sm:text-xl text-center'>
                                {t(statusConfig.titleText)}
                            </h2>
                            <p className='text-neutral-400 text-lg max-sm:text-base text-center'>
                                {t(statusConfig.subtitleText)}
                            </p>
                        </div>

                        <Button
                            label={t('Go to Dashboard')}
                            className='justify-center w-max'
                            onClick={handleGoToDashboard}
                        />
                    </div>
                </div>
            </div>
            <Icon
                name={'ShadowBig'}
                className='w-full h-[447px] absolute bottom-0 left-0 z-[1]'
            />
        </div>
    );
};

export default PaymentSuccess;
