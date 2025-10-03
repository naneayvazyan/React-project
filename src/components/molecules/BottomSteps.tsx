import React from 'react';
import { IBottomStep } from 'types/steps';
import Icon from '../atoms/Icon';
import { useTranslation } from 'react-i18next';

export interface IBottomSteps {
    steps: IBottomStep[];
    currentStep: number
}

const BottomSteps: React.FC<IBottomSteps> = ({ steps, currentStep }) => {
    const { t } = useTranslation()
    return (
        <div className='flex items-center justify-center gap-[30px] py-[32px] bg-gray-950  absolute bottom-0 right-0 w-full max-xl:gap-[10px] max-md:py-4 max-md:hidden'>
            {steps.map((step, index) => {
                return (
                    <div key={index} className='flex gap-[30px] max-xl:gap-[10px] max-md:gap-0'>
                        <div className='flex items-center gap-[20px] max-xl:gap-[10px] max-md:flex-col'>
                            <div
                                className={`rounded-full border font-black flex items-center justify-center ${index === currentStep
                                    ? 'border-green-450 w-[50px] h-[50px] bg-green-450 text-neutral-900 text-[26px] leading-[31px] max-xl:text-[22px] max-md:w-[35px] max-md:h-[35px]'
                                    : 'border-white w-10 h-10 text-white text-lg max-md:w-[35px] max-md:h-[35px] max-md:text-[14px]'
                                    }`}
                            >
                                {index < currentStep ? <Icon name='Done' className='text-white' /> : index + 1}
                            </div>
                            <div className='flex flex-col text-white justify-center'>
                                <div className='text-base leading-[19px] max-md:hidden'>{`${t('Step')} ${index + 1
                                    }`}</div>
                                <div
                                    className={`text-[22px] font-bold leading-[26px] max-xl:text-[18px] max-md:text-[14px] max-md:text-center ${index === currentStep ? 'text-green-450' : ''
                                        }`}
                                >
                                    {t(step.label)}
                                </div>
                            </div>
                        </div>
                        {index !== steps.length - 1 && (
                            <div
                                className={`w-[50px] border-t mt-[25px] ${index + 1 < currentStep ? 'border-green-450' : 'border-white'
                                    } max-xl:w-[40px] max-md:mt-[15px]`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default BottomSteps;
