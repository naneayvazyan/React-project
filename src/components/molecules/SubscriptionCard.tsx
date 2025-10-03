import React, { useEffect, useState } from 'react';
import Button from '../atoms/Button';
import Icon from '../atoms/Icon';
import { useRouteTranslation } from 'hooks';

interface ISubscriptionCardProps {
    title: string;
    price: number;
    docsLimit:number;
    contactsLimit: number;
    interval?: 'month' | 'year' | 'week' | 'day';
    description?: string;
    isCurrent?: boolean;
    onUpgrade?: () => void;
    isButtonLoading?: boolean;
    isButtonDisabled?: boolean;
}

const SubscriptionCard: React.FC<ISubscriptionCardProps> = ({
    title,
    price,
    docsLimit,
    interval = 'month',
    description,
    contactsLimit,
    isCurrent = false,
    isButtonLoading = false,
    isButtonDisabled = false,
    onUpgrade,
}) => {
    const t = useRouteTranslation();
    const [desc, setDesc] = useState<{ count: number; description: string }>({
        count: 0,
        description: '',
    });
    const parseDocumentString = (value: number) => {
        if (!value) {
            setDesc({ count: 0, description: 'UnlimitedDocuments' });
            return;
        }
        const count = value
        if (isNaN(count)) {
            setDesc({ count: 0, description: 'UnlimitedDocuments' });
            return;
        }
        setDesc({
            count: count,
            description: 'documentsMonth', // Using the same translation for all intervals for now
        });
    };
    useEffect(() => {
        parseDocumentString(docsLimit);
    }, [docsLimit, interval]);
    return (
        <div className='border border-[#212024] rounded-lg p-4 sm:p-6 lg:p-[25px] flex flex-col gap-3 sm:gap-4 lg:gap-5 justify-between w-full shadow-lg hover:shadow-xl transition-shadow duration-300'>
            <h3 className='text-white text-lg sm:text-xl lg:text-2xl font-semibold'>{t(title)}</h3>
            {description && (
                <p className='text-gray-400 text-xs sm:text-sm leading-relaxed'>{description}</p>
            )}
            <div className='space-y-2'>
            <p className='text-white text-sm sm:text-base flex gap-2 sm:gap-[10px] items-center'>
                <Icon name='FullCheck' className='flex-shrink-0' />{' '}
                <span>{desc.count ? desc.count + ' ' + t(desc.description) : t(desc.description)}</span>
            </p>
            <p className='text-white text-sm sm:text-base flex gap-2 sm:gap-[10px] items-center'>
                <Icon name='FullCheck' className='flex-shrink-0' />{' '}
                <span>{contactsLimit ? contactsLimit + ' ' + t('contacts/month') : t(desc.description)}</span>
            </p>
            </div>
            <p className='text-white text-xl sm:text-2xl font-bold'>
                {price ? price + '₪ ' + t(interval === 'month' ? 'perMonth' : interval === 'year' ? 'perYear' : interval === 'week' ? 'perWeek' : 'perDay') : t('Free')}
            </p>
            {isCurrent ? (
                <div className='w-full h-8 sm:h-10 border border-[#1C1B22] bg-[#141318] rounded-lg text-white flex justify-center items-center text-xs sm:text-sm font-bold'>
                    {t('Current')}
                </div>
            ) : (
                <>
                    {price > 0 && (
                        <Button
                            label={t('UpgradeSubscription')}
                            leftIcon={'Stars'}
                            className='justify-center text-sm sm:text-base'
                            onClick={onUpgrade}
                            isLoading={isButtonLoading}
                            disabled={isButtonDisabled}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default SubscriptionCard;
