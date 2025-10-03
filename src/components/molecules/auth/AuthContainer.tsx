import React from 'react';

import Icon from 'components/atoms/Icon';
import Logo from 'components/atoms/Logo';

interface IAuthContainer {
    children: React.ReactNode;
    isSuccess:boolean
}

const AuthContainer: React.FC<IAuthContainer> = ({ children, isSuccess }) => {

    return (
        <div className='w-full h-screen bg-neutral-900 relative flex flex-col gap-[90px] items-center justify-center max-sm:gap-[30px]'>
            <div className='flex gap-4 items-center'>
                <Logo imageName="logoText" height={50} width={200} />
            </div>
            <div className='w-[500px] max-sm:w-[90%] relative z-[5] border border-neutral-975 rounded-[20px] px-5 py-[30px] pb-[41px]'>
                <Icon
                    name={isSuccess ? 'ShadowSmall' : 'ShadowSmallRed'}
                    size='100%'
                    className='absolute top-0 left-0 w-full z-[1]'
                />
                {children}
            </div>
            <Icon
                name={isSuccess ? 'ShadowBig' : 'ShadowBigRed'}
                className='w-full h-[447px] absolute bottom-0 left-0 z-[1]'
            />
        </div>
    );
};

export default AuthContainer;
