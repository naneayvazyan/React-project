import React from 'react';
import Icon from 'components/atoms/Icon';
import { useTranslation } from 'react-i18next';

const EmailVerificationSent: React.FC = () => {
    const { t } = useTranslation()
    return (
        <div className='w-full h-full flex flex-col relative z-[5] px-[70px] pt-[40px] pb-[40px] max-sm:px-[30px]'>
            <div className='flex flex-col gap-10 items-center'>
                <div className='flex items-center justify-center gap-2 rounded-xl w-24 h-24 bg-[#46464621]'>
                    <Icon name='EmailTransfer' size='80px' color='#17A25F' />
                </div>

                <h2 className='text-white text-3xl max-sm:text-xl text-center'>
                    {t('EmailSentMessage')}
                </h2>
            </div>
        </div>
    );
};

export default EmailVerificationSent;
