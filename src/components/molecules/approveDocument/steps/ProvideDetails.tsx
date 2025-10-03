import { IPlacedField } from 'store/pdf/pdfTypes';
import { EFieldType } from 'types/pdf';
import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useFillFieldsMutation } from 'store/tasks/tasks';
import { CustomCalendar } from '../../Calendar';
import CheckButton from 'components/atoms/CheckButton';
import Input from 'components/atoms/Input';
import Button from 'components/atoms/Button';
import Icon from 'components/atoms/Icon';
import { useAppSelector } from 'store';
import { useActions, useResponsive } from 'hooks';
import { useTranslation } from 'react-i18next';

interface IProvideDetailsProps {
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}
const ProvideDetails: React.FC<IProvideDetailsProps> = ({ setCurrentStep }) => {
    const sigCanvasRef = useRef<SignatureCanvas>(null);
    const [fillFields, { isLoading }] = useFillFieldsMutation();
    const { t } = useTranslation();
    const { isMobile } = useResponsive();
    const { boxState, taskId, clientId } = useAppSelector((state) => state.pdf);
    const { fillValue } = useActions();

    const handleInputChange = (id: string, value: string) => {
        fillValue({ id, value });
    };

    const handleCheckboxChange = (value: boolean, id: string) => {
        fillValue({ id, value: value + '' });
    };

    const onChangeCalendar = (value: Date, id: string) => {
        fillValue({ id, value: value.toISOString() });
    };

    const handleSignatureEnd = () => {
        const pad = sigCanvasRef.current;
        if (!pad || pad.isEmpty()) {
            alert(t('Please sign first'));
            return;
        }
        const dataUrl = pad.toDataURL();
        const signatureFields = boxState.filter((field) => field.type === EFieldType.SIGNATURE);
        signatureFields.forEach((field) => {
            if (field.id) {
                handleInputChange(field.id, dataUrl);
            }
        });
    };

    const clearSignature = () => {
        sigCanvasRef.current?.clear();
        const signatureFields = boxState.filter((field) => field.type === EFieldType.SIGNATURE);
        signatureFields.forEach((field) => {
            if (field.id) {
                handleInputChange(field.id, '');
            }
        });
    };

    const handleSubmit = async () => {
        if (!taskId || !clientId) {
            return;
        }

        try {
            const fields = boxState
                .filter((field) => field.value && field.id)
                .map((field) => ({
                    fieldId: field.id!,
                    value: field.value!,
                }));

            await fillFields({
                taskId,
                clientId,
                fields,
            });

            setCurrentStep(2);
        } catch (error) {
            console.error('Failed to fill fields:', error);
        }
    };

    const isFormValid = () => {
        const allFieldsFilled = boxState.every((field) => {
            if (field.type === EFieldType.SIGNATURE) {
                return true;
            }
            if (field.type === EFieldType.CHECKBOX) {
                return field.value !== undefined && field.value !== '';
            }
            return field.value && field.value.trim() !== '';
        });
        const signatureFields = boxState.filter((field) => field.type === EFieldType.SIGNATURE);
        const signatureValid = signatureFields.length === 0 || signatureFields.some((field) => field.value && field.value.trim() !== '');

        return allFieldsFilled && signatureValid;
    };

    const renderField = (field: IPlacedField) => {
        switch (field.type) {
            case EFieldType.SIGNATURE:
                return null;

            case EFieldType.DATE:
                return (
                    <CustomCalendar
                        value={new Date(field.value || Date.now())}
                        range={false}
                        onChange={(value) => onChangeCalendar(value as Date, field.id!)}
                        placeholder=''
                    />
                );

            case EFieldType.CHECKBOX:
                return (
                    <div className='py-[10px]'>
                        <CheckButton
                            key={field.id}
                            checked={field.value === 'true'}
                            onChange={(checked: boolean) =>
                                handleCheckboxChange(checked, field.id!)
                            }
                            size='small'
                            label={field.title}
                        />
                    </div>
                );

            case EFieldType.FREE_TEXT:
                return (
                    <Input
                        value={field.value}
                        onChange={(e) => handleInputChange(field.id!, e)}
                        className='w-full bg-[#12121221]'
                    />
                );

            default:
                return null;
        }
    };
    const signatureFields = boxState.filter((field) => field.type === EFieldType.SIGNATURE);
    const hasSignatureFields = signatureFields.length > 0;
    const sortedFields = [...boxState].sort((a, b) => {
        const order: Record<EFieldType, number> = {
            [EFieldType.DATE]: 0,
            [EFieldType.FREE_TEXT]: 1,
            [EFieldType.CHECKBOX]: 2,
            [EFieldType.SIGNATURE]: 3,
        };
        return order[a.type] - order[b.type];
    });

    return (
        <div className='w-full h-full flex flex-col items-center justify-center py-[23px] max-md:px-2'>
            <div className='w-full max-w-[650px] p-5 rounded-[20px] border border-gray-900 bg-gray-950 flex flex-col gap-5 max-h-full h-[calc(100vh-160px)] max-md:!h-[calc(100vh-50px)] overflow-auto'>
                <h2 className='text-2xl text-white mb-5 text-center'>{t('ProvideDetails')}</h2>
                {sortedFields.map((field, index) => {
                    if (field.type !== EFieldType.SIGNATURE) {
                        return (
                            <div key={field.id || index}>
                                {field.type !== EFieldType.CHECKBOX && (
                                    <p className='mb-3 text-xs font-bold text-white'>
                                        {field.title}
                                    </p>
                                )}
                                {renderField(field)}
                            </div>
                        );
                    }
                    return null;
                })}
                {hasSignatureFields && (
                    <div className='relative'>
                        <p className='mb-3 text-xs font-bold text-white'>
                            {signatureFields.length > 1
                                ? `${t('Signature')} (${signatureFields.length} ${t('fields')} )`
                                : signatureFields[0]?.title || t('Signature')}
                        </p>
                        <SignatureCanvas
                            ref={sigCanvasRef}
                            penColor='black'
                            canvasProps={{
                                height: isMobile ? 500 : 250,
                                className:
                                    'signature-canvas bg-gray-900 border border-green-500 rounded cursor-crosshair !w-full !max-w-[600px]',
                            }}
                            onEnd={handleSignatureEnd}
                        />
                        <div>
                            <Icon
                                name='Reload'
                                className='text-gray-450 cursor-pointer absolute top-[35px] right-[15px]'
                                onClick={clearSignature}
                            />
                        </div>
                        {signatureFields.length > 1 && (
                            <p className='mt-2 text-xs text-gray-400'>
                                {`${t("This signature will be applied to all")} ${signatureFields.length} ${t("signature fields")}`}
                            </p>
                        )}
                    </div>
                )}
                <div className='mt-[17px] flex w-full justify-end'>
                    <Button
                        label={t('Continue')}
                        onClick={handleSubmit}
                        className='justify-center w-max'
                        rightIcon='ArrowRight'
                        isLoading={isLoading}
                        disabled={isLoading || !isFormValid()}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProvideDetails;
