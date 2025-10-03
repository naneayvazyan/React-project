import React from 'react';
import { Link } from 'react-router-dom';
import { useRouteTranslation } from 'hooks';
import { ROUTE_PATHS } from 'routes/consts';
import { Icon } from 'components';

const TermsAndConditions: React.FC = () => {
    const t = useRouteTranslation();

    return (
        <div className='min-h-screen bg-neutral-900 flex flex-col p-4'>
            <div className='w-full  border border-neutral-975 rounded-[20px] overflow-y-auto flex-1'>
                <div className='p-6 md:p-8'>
                    <div className='flex flex-row sm:items-center gap-2 mb-8'>
                        <Link to={ROUTE_PATHS.SIGNIN}>
                            <Icon name='ArrowLeft' className='text-white' size='28' />
                        </Link>
                        <h1 className='text-2xl md:text-3xl font-bold text-white'>{t('title')}</h1>
                    </div>

                    <div className='text-gray-400 max-w-none'>
                        <p className='text-sm text-gray-450 mb-6'>
                            {t('lastUpdated')} {new Date().toLocaleDateString()}
                        </p>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('acceptanceOfTerms.title')}
                            </h2>
                            <p className='mb-4'>{t('acceptanceOfTerms.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('useLicense.title')}
                            </h2>
                            <p className='mb-4'>{t('useLicense.content')}</p>
                            <ul className='list-disc pl-4 md:pl-6 mb-4 space-y-2'>
                                <li>{t('useLicense.item1')}</li>
                                <li>{t('useLicense.item2')}</li>
                                <li>{t('useLicense.item3')}</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('userAccount.title')}
                            </h2>
                            <p className='mb-4'>{t('userAccount.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('serviceDescription.title')}
                            </h2>
                            <p className='mb-4'>{t('serviceDescription.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('prohibitedUses.title')}
                            </h2>
                            <p className='mb-4'>{t('prohibitedUses.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('paymentTerms.title')}
                            </h2>
                            <p className='mb-4'>{t('paymentTerms.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('intellectualProperty.title')}
                            </h2>
                            <p className='mb-4'>{t('intellectualProperty.content')}</p>
                        </section>
                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('contactInformation.title')}
                            </h2>
                            <p className='mb-4'>{t('contactInformation.content')}</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
