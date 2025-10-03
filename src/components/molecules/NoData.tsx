import React from 'react'
import Icon from '../atoms/Icon';

interface INoDataProps {
    title: string;
    message: string
}

const NoData: React.FC<INoDataProps> = ({ title, message }) => {

    return <div className='flex flex-col items-center justify-center  gap-[25px] w-full h-full'>
        <div className="w-[56px] h-[56px] bg-neutral-925 rounded-[14px] shadow-[0_0_24px_#1a1a1a] p-2 flex items-center justify-center">
            <Icon name='FolderOpened' size='40' color='#333' />
        </div>
        <div className='flex flex-col gap-2 w-full items-center justify-center'>
            <span className='text-lg text-white'>{title}</span>
            <span className='text-sm text-gray-450'>{message}</span>
        </div>


    </div>
}

export default NoData