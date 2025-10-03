import React from 'react';
import { Link } from 'react-router-dom';
import { useRouteTranslation } from 'hooks';
import { ROUTE_PATHS } from 'routes/consts';
import { Icon } from 'components';

const PrivacyPolicy: React.FC = () => {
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
                                {t('informationWeCollect.title')}
                            </h2>
                            <p className='mb-4'>{t('informationWeCollect.content')}</p>
                            <ul className='list-disc pl-4 md:pl-6 mb-4 space-y-2'>
                                <li>{t('informationWeCollect.item1')}</li>
                                <li>{t('informationWeCollect.item2')}</li>
                                <li>{t('informationWeCollect.item3')}</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('howWeUseYourInformation.title')}
                            </h2>
                            <p className='mb-4'>{t('howWeUseYourInformation.content')}</p>
                            <ul className='list-disc pl-4 md:pl-6 mb-4 space-y-2'>
                                <li>{t('howWeUseYourInformation.item1')}</li>
                                <li>{t('howWeUseYourInformation.item2')}</li>
                                <li>{t('howWeUseYourInformation.item3')}</li>
                                <li>{t('howWeUseYourInformation.item4')}</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('informationSharing.title')}
                            </h2>
                            <p className='mb-4'>{t('informationSharing.content')}</p>
                            <ul className='list-disc pl-4 md:pl-6 mb-4 space-y-2'>
                                <li>{t('informationSharing.item1')}</li>
                                <li>{t('informationSharing.item2')}</li>
                            </ul>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('dataSecurity.title')}
                            </h2>
                            <p className='mb-4'>{t('dataSecurity.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('yourRights.title')}
                            </h2>
                            <p className='mb-4'>{t('yourRights.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('cookiesAndTracking.title')}
                            </h2>
                            <p className='mb-4'>{t('cookiesAndTracking.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('childrensPrivacy.title')}
                            </h2>
                            <p className='mb-4'>{t('childrensPrivacy.content')}</p>
                        </section>

                        <section className='mb-8'>
                            <h2 className='text-xl md:text-2xl font-semibold text-white mb-4'>
                                {t('contactUs.title')}
                            </h2>
                            <p className='mb-4'>{t('contactUs.content')}</p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
