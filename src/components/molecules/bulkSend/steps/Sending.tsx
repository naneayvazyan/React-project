import { useRouteTranslation } from 'hooks';
import Icon from 'components/atoms/Icon';
import React from 'react';

interface ISendingProps {
    progress: number;
    message?: string;
}

const Sending: React.FC<ISendingProps> = ({
    progress,
    message = 'Sending',

}) => {
    const t = useRouteTranslation()

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-209px)] text-white space-y-6 relative">
            <Icon name='GreenShadow' className='w-full h-full absolute -z-1' />
            <div className='flex flex-col items-center justify-center gap-[70px] z-2 absolute'>
                <Icon name='Loading' size='100' className="text-green-500" />
                <div className='flex flex-col gap-[47px] justify-center items-center'>
                    <p className="text-2xl">{t(message)}</p>
                    <div className="w-[620px] h-[30px] rounded-lg border border-[#17161B] bg-gray-950 overflow-hidden p-[6px]">
                        <div
                            className="h-full bg-green-500 transition-all duration-500 rounded-[3px]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-[32px] font-bold leading-[38px]">{progress}%</p>
                </div>
            </div>
        </div>
    );
};

export default Sending;
