import { useTranslation } from 'react-i18next';
import React, { useRef } from 'react';

import {Icon} from "components"

import { IActivityStep } from 'types/steps';

interface IDocumentActivityPanel {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    steps: IActivityStep[]
    currentStepNumber: number
}
const DocumentActivityPanel: React.FC<IDocumentActivityPanel> = ({ isOpen, setIsOpen, steps }) => {
    const ref = useRef<HTMLDivElement>({} as HTMLDivElement);
    const { t } = useTranslation()

    return (
        <div
            className={`activity-panel ${isOpen ? 'open' : ''
                } flex flex-col items-center gap-[150px] bg-gray-950 max-xs:w-full`}
            ref={ref}
        >
            <div className='w-full flex items-center justify-between'>
                <div className='flex gap-[10px] items-center justify-center'>
                    <Icon name='MessageGear' className='text-green-450' />
                    <h2 className='text-white text-2xl'>{t('DocumentActivity')}</h2>
                </div>
                <Icon
                    name='Close'
                    className='text-gray-450 cursor-pointer'
                    onClick={() => setIsOpen(false)}
                />
            </div>
            <div className='flex flex-col gap-[10px]'>
                {steps.map((step, index) => {
                    return (
                        <div key={index} className='flex flex-col gap-[10px] rtl:justify-end'>
                            <div className='flex items-center gap-5'>
                                <div
                                    className={`w-10 h-10 rounded-full border ${step.isDone ? 'border-green-450' : 'border-white'
                                        }  flex items-center justify-center`}
                                >
                                    <Icon name={step.icon} className='text-white' />
                                </div>
                                <div className='flex flex-col gap-[10] text-white justify-center'>
                                    <div className='text-sm'>{step.time}</div>
                                    <div className='text-[22px] font-bold'>{t(step.label)}</div>
                                </div>
                            </div>
                            {index !== steps.length - 1 && (
                                <div
                                    className={`h-[50px] border-l ml-5 rtl:border-r rtl:mr-5 rtl:border-l-0 ${step.isDone ? 'border-green-450' : 'border-white'
                                        }`}
                                />
                            )}

                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DocumentActivityPanel;
