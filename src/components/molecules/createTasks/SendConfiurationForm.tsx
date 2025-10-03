import Button from 'components/atoms/Button';
import React, { useEffect, useState } from 'react';
import { Value } from 'types/calendarTypes';
import { CustomCalendar } from 'components/molecules/Calendar';
import Select, { IOption } from 'components/atoms/Select';
import CheckButton from 'components/atoms/CheckButton';
import { useAppSelector } from 'store';
import { useActions } from 'hooks';
import { ISendTaskFields } from '@/store/template/templateTypes';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATHS } from 'routes/consts';
import { SUCCESS_MESSAGES } from 'utils/consts/messages';
import toast from 'react-hot-toast';
import { useRouteTranslation } from 'hooks';
import { EConfigType } from 'types/pdf';
import { useTranslation } from 'react-i18next';

interface ISendConfiurationForm { }
const SendConfiurationForm: React.FC<ISendConfiurationForm> = () => {
    const [calendarValue, setCalendarValue] = useState<Value>(null);
    const [isSelectedNow, setIsSelectedNow] = useState(false);
    const [selectedHour, setSelectedHour] = useState<number | null>(null);

    const { boxState, selectedFile } = useAppSelector((state) => state.pdf);
    const { isLoading, isSuccess, errorMassage } = useAppSelector((state) => state.template);
    const navigate = useNavigate();

    const { sendTemplate, clearTemplateState, clearStatusState } = useActions();
    const t = useRouteTranslation();
    const { t: t1 } = useTranslation();
    const hourOptions: IOption[] = (() => {
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        
        // If no date is selected or date is in the future, show all hours
        if (!calendarValue || (calendarValue as Date).toDateString() !== now.toDateString()) {
            return Array.from({ length: 24 }, (_, index) => ({
                label: `${index.toString().padStart(2, '0')}:00`,
                value: index,
            }));
        }
        
        // If today is selected, only show future hours
        const startHour = currentMinute > 0 ? currentHour + 1 : currentHour;
        const hours = [];
        
        for (let i = startHour; i < 24; i++) {
            hours.push({
                label: `${i.toString().padStart(2, '0')}:00`,
                value: i,
            });
        }
        
        return hours;
    })();

    const selectedValue = (item: IOption) => {
        setSelectedHour(item.value as number);
    };

    const onChangeCalendar = (value: Value) => {
        setCalendarValue(value);
    };

    const sendTemplete = () => {
        let sentTime: string;

        if (calendarValue && selectedHour !== null) {
            const selectedDate = new Date(calendarValue as Date);
            selectedDate.setHours(selectedHour, 0, 0, 0);
            sentTime = selectedDate.toISOString();
        } else {
            sentTime = new Date().toISOString();
        }

        const formatedFields: ISendTaskFields[] = boxState.map((box) => {
            return {
                label: box.title || box.type,
                height: box.height,
                width: box.width,
                type: box.type,
                x: box.x,
                y: box.y,
                receiverId: box.client ?? '',
                sendType: box.sendType ?? EConfigType.EMAIL,
                page: box.page
            };
        });
        const formData = new FormData();

        formData.append('file', selectedFile!);
        formData.append('templateName', selectedFile!.name);
        if (!isSelectedNow) {
            formData.append('sentTime', sentTime);
        }
        formData.append('fields', JSON.stringify(formatedFields));

        sendTemplate(formData);
    };

    useEffect(() => {
        if (isSuccess) {
            toast.success(t1(SUCCESS_MESSAGES.CREATE_TASK));
            clearTemplateState();
            clearStatusState();
            navigate(ROUTE_PATHS.TASKS_MY);
        } else if (errorMassage) {
            toast.error(t1(errorMassage));
            clearStatusState();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSuccess, errorMassage]);

    return (
        <div className='w-full h-full border pb-5 border-gray-900 rounded-[20px] bg-gray-950 flex flex-col justify-between'>
            <div className='flex flex-col gap-[30px]'>
                <p className='text-2xl text-center text-white pt-5 px-5'>
                    {t('SendConfiguration')}
                </p>
                <div className='flex flex-col itens-start justify-start mt-[17px] gap-5'>
                    <span className='text-lg text-white px-5'>{t('Schedule')}</span>
                    <div className='w-full flex justify-between gap-4 px-5 max-xs:flex-col'>
                        <div className='max-w-[350px] w-full'>
                            <CustomCalendar
                                onChange={onChangeCalendar}
                                value={calendarValue}
                                className='!min-w-[50px] !w-full'
                                disabled={isSelectedNow}
                                placeholder={t('SelectDate')}
                                minDate={new Date()}
                            />
                        </div>
                        <Select
                            size='big'
                            title={t('Hour')}
                            optionList={hourOptions}
                            selectValue={(item) => selectedValue(item)}
                            className='!w-full !h-full !max-w-[175px] max-xs:!max-w-full'
                            leftIcon='Clock'
                            disabled={isSelectedNow}
                            emptyMessage={t1('No available hours for today')}
                        />
                    </div>
                    <div className='px-5'>
                        <CheckButton
                            label={t('SendNow')}
                            checked={isSelectedNow}
                            onChange={(checked) => setIsSelectedNow(checked)}
                        />
                    </div>
                </div>
            </div>
            <div className='flex w-full justify-end px-5'>
                <Button
                    onClick={sendTemplete}
                    label={t('Send')}
                    rightIcon={isLoading ? 'Loading' : 'Done'}
                    className='w-max'
                    disabled={
                        (!isSelectedNow && !(typeof selectedHour === 'number' && calendarValue)) ||
                        isLoading
                    }
                />
            </div>
        </div>
    );
};

export default SendConfiurationForm;
