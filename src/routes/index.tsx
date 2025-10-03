import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import { ModalProvider } from 'layouts/provider/ModalProvider';
import { RouteController } from './RouteController';
import routesList from './routes';

export const RoutesWrapper: React.FC = () => {
    return (
        <Routes>
            {routesList.map(
                ({ element: Element, path, isPrivate, hasLayout, modalKey, role }) => (
                    <Route
                        key={path}
                        path={path}
                        element={
                            <RouteController
                                isPrivate={isPrivate}
                                path={path}
                                hasLayout={hasLayout}
                                role={role}
                            >
                                <Suspense fallback={<div className='w-full h-screen bg-neutral-900 relative flex flex-col gap-[90px] items-center justify-center'/>}>
                                    {modalKey !== undefined ? (
                                        <ModalProvider type={modalKey}>
                                            <Element />
                                        </ModalProvider>
                                    ) : (
                                        <Element />
                                    )}
                                </Suspense>
                            </RouteController>
                        }
                    />
                ),
            )}
        </Routes>
    );
};
