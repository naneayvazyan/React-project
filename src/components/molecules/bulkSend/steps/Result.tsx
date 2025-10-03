import React from 'react';

import { Button, Icon } from 'components'

import { useRouteTranslation } from 'hooks';
import { IconName } from 'assets/icons';

interface IResultProps {
    success: boolean
    onClickDownload?: () => void
}

const TITLE = {
    SUCCESS: 'SuccessResult',
    ERROR: 'ErrorResult',
};

const Result: React.FC<IResultProps> = ({
    success,
    onClickDownload
}) => {
    const t = useRouteTranslation()

    const statusConfig = success
        ? {
            iconName: 'Success',
            iconColor: '#17A25F',
            titleText: TITLE.SUCCESS,
            paddingY: 'pt-[20px] pb-[10px]',
        }
        : {
            iconName: 'Cancel',
            iconColor: '#A22C17',
            titleText: TITLE.ERROR,
            paddingY: 'pt-[46px] pb-[36px]',
        };

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-209px)] text-white space-y-6 relative">
            <Icon name={success ? 'GreenShadow' : 'RedShadow'} className='w-full h-full absolute -z-1' />
            <div className='flex flex-col gap-[30px] items-center justify-center z-2 absolute max-w-[490px]'>
                <div className='flex items-center justify-center gap-2 rounded-xl w-24 h-24 bg-[#46464621]'>
                    <Icon name={statusConfig.iconName as IconName} size='80px' color={statusConfig.iconColor} />
                </div>
                <h2 className='text-white text-2xl max-sm:text-xl text-center'>{t(statusConfig.titleText)}</h2>
                {!success && (
                    <Button
                        label={t('Download')}
                        rightIcon='Download'
                        className='justify-center w-max !bg-blue-900 !border-none mt-[17px]'
                        variant='transparent'
                        onClick={onClickDownload}
                    />
                )}
            </div>
        </div>
    );
};

export default Result;
