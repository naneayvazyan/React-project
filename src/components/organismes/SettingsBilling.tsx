import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SubscriptionCard from '../molecules/SubscriptionCard';
import Table from '../molecules/Table';
import { BILLING_TABLE_COLUMN, BillingRowType, convertBillingDataToTable } from 'utils/mocks/billing';
import { useRouteTranslation } from 'hooks';
import { useCechkoutMutation, useGetPackagesQuery, useGetPaymentHistoryQuery } from 'store/payments/payments';
import { IPackage } from 'store/payments/paymentsType';
import { ROUTE_PATHS } from 'routes/consts';
import { auth } from 'store/auth/selector';
import { useAppSelector } from 'store';
import { PARAMS } from 'utils/enum';
import Icon from '../atoms/Icon';
import i18n from 'i18n';

const SettingsBilling: React.FC = () => {
    const [params, setParams] = useState({
        limit: 10,
        page: 1,
    });
    const [currentLanguage, setCurrentLanguage] = useState(i18n.language);
    const t = useRouteTranslation();
    const navigate = useNavigate();
    const { data: packageData, isLoading: packageDataLoading } = useGetPackagesQuery(null);
    const { data: historyData, isLoading: historyLoading } = useGetPaymentHistoryQuery({
        page: params.page,
        limit: params.limit,
    });
    const [loadingButtonId, setLoadingButtonId] = useState<string | null>(null);
    const { data: user } = useAppSelector(auth.user);



    const handleParamsChange = (value: string | number | Date[], type: PARAMS) => {
        setParams((prevState) => ({
            ...prevState,
            [type]: value,
        }));
    };
    const billingTableData: BillingRowType[] = historyData?.data?.map((item: any) =>
        convertBillingDataToTable(item)
    ) || [];

    const NO_DATA_MESSAGE = {
        textOne: t('noDataTitle'),
        textTwo: t('noDataMessage'),
    };

    const [cechkout, { data: checkoutData, isLoading: isCheckoutLoading, isSuccess, isError }] =
        useCechkoutMutation();

    const handleUpgrade = async (packageId: string) => {
        setLoadingButtonId(packageId);
        const language = localStorage.getItem('language')?.toUpperCase()
        try {
            await cechkout({ packageId, language: language || 'HE' }).unwrap();
        } catch (error) {
            console.error('Checkout failed:', error);
        } finally {
            setLoadingButtonId(null);
        }
    };

    useEffect(() => {
        if (isSuccess && !isCheckoutLoading && !isError) {
            if (checkoutData?.data?.Url) {
                window.open(checkoutData?.data?.Url, '_blank');
            } else {
                navigate(ROUTE_PATHS.PAYMENT_SUCCESS, { replace: true });
            }
        } else if (isError && !isCheckoutLoading) {
            navigate(ROUTE_PATHS.PAYMENT_ERROR, { replace: true });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess, isError, isCheckoutLoading]);

    useEffect(() => {
        const handleLanguageChange = (lng: string) => {
            setCurrentLanguage(lng);
        };
        i18n.on('languageChanged', handleLanguageChange);
        return () => {
            i18n.off('languageChanged', handleLanguageChange);
        };
    }, []);

    if (packageDataLoading || historyLoading) {
        return (
            <div className='h-[calc(100vh-120px)] flex items-center justify-center'>
                <div className='text-center flex flex-col items-center justify-center'>
                    <Icon name='Loading' size='100' className='text-green-500 mb-4' />
                    <p className='text-white text-lg'>{t('LoadingPage')}</p>
                </div>
            </div>
        );
    }

    return (
        <div className='flex flex-col w-full gap-[30px]'>
            <div className='flex flex-col gap-5'>
                <h1 className='text-white text-2xl py-[10px]'>{t('Subscription')}</h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[20px]'>
                    {packageData?.map((plan: IPackage) => (
                        <SubscriptionCard
                            key={plan.id}
                            title={plan.name}
                            price={plan.price}
                            docsLimit={plan.limit}
                            contactsLimit={plan.contacts}
                            interval={plan.interval}
                            description={currentLanguage === 'he' ? plan.description.he : plan.description.en}
                            isCurrent={plan.id === user?.Subscriptions[0].packageId}
                            onUpgrade={() => handleUpgrade(plan.id)}
                            isButtonLoading={loadingButtonId === plan.id}
                            isButtonDisabled={loadingButtonId !== null && loadingButtonId !== plan.id}
                        />
                    ))}
                </div>
            </div>
            <div className='flex flex-col gap-5'>
                <h1 className='text-white text-2xl py-[10px]'>{t('BillingHistory')}</h1>
                <Table<BillingRowType>
                    hasFooter
                    pageSize={params.limit}
                    currentPage={params.page}
                    data={billingTableData}
                    columns={BILLING_TABLE_COLUMN}
                    tableBodyClassName={'h-[calc(100vh-670px)]  !rounded-lg'}
                    totalItems={isSuccess ? historyData?.pagination.total : 0}
                    totalPages={isSuccess ? historyData?.pagination.totalPages : 0}
                    onPageChange={(value) => handleParamsChange(value, PARAMS.PAGE)}
                    onPageSizeChange={(value) => handleParamsChange(value, PARAMS.LIMIT)}
                    noDataMessages={NO_DATA_MESSAGE}
                />
            </div>
        </div>
    );
};

export default SettingsBilling;
