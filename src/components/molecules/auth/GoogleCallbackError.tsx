import React from 'react';
import { IconName } from 'assets/icons';
import Button from 'components/atoms/Button';
import Icon from 'components/atoms/Icon';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTE_PATHS } from 'routes/consts';

const statusConfig = {
    iconName: 'Cancel',
    iconColor: '#A22C17',
    titleText: 'Something went wrong, please try again a little later',
    paddingY: 'pt-[46px] pb-[36px]',
};

const GoogleCallbackError: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const handleSubmit = () => {
        navigate(ROUTE_PATHS.SIGNIN, { replace: true });
    };
    return (
        <div className='w-full h-screen bg-neutral-900 relative flex flex-col gap-[90px] items-center justify-center max-sm:gap-[30px]'>
            <div className='max-w-[600px] max-sm:w-[90%] relative z-[5] border border-neutral-975 rounded-[20px] px-5 py-[30px] pb-[41px]'>
                <Icon
                    name={'ShadowSmallRed'}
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
                        <h2 className='text-white text-3xl max-sm:text-xl text-center'>
                            {t(statusConfig.titleText)}
                        </h2>

                        <Button
                            label={t('Go to Sign In')}
                            className='justify-center w-max'
                            onClick={handleSubmit}
                        />
                    </div>
                </div>
            </div>
            <Icon
                name={'ShadowBigRed'}
                className='w-full h-[447px] absolute bottom-0 left-0 z-[1]'
            />
        </div>
    );
};

export default GoogleCallbackError;
