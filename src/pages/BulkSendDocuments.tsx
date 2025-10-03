import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Result, Sending, Preview } from 'components';

import { useBulkCreateTaskMutation } from 'store/tasks/tasks';
import { ERROR_MESSAGES } from 'utils/consts/messages';
import { useAuth, useRouteTranslation } from 'hooks';
import { handleCSVImportResults } from 'utils/CSV';
import { CLIENT_API } from 'store/endpoints';
import { downloadCSV } from 'utils/CSV';

import { IBatchProgressParsedData, IClientTableData, IImportResult } from 'types/clients';
import { EventSource } from 'eventsource';
import { useTranslation } from 'react-i18next';

const BulkSendDocuments: React.FC = () => {
    const {token} = useAuth()
    const t = useRouteTranslation()
    const { t: t1 } = useTranslation();
    const [parsedClientData, setParsedClientData] = useState<IImportResult[] | []>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const [jobId, setJobId] = useState("")

    const [createTask] = useBulkCreateTaskMutation()

    useEffect(() => {
        if(jobId) {
            getBatchProgress()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobId]);

    const isSomeClientsFailedToCreate = (clients: IImportResult[]) => {
        return clients.some(client => client.hasOwnProperty("imported") ? !client.imported : false)
    }

    const createBulkTask = async (jobId: string, templateId: string, clients: IClientTableData[]) => {
        setCurrentStep(1)

        setTimeout(() => {
            setJobId(jobId)
        },5000)

        const csvText = await createTask({ clients, jobId, templateId }).unwrap();
        const parsedClientData: IImportResult[] | undefined = handleCSVImportResults(csvText)

        if (!parsedClientData) {
            toast.error(t1(ERROR_MESSAGES.PASE_CSV_FILE));
            return;
        }

        if (isSomeClientsFailedToCreate(parsedClientData)) {
            setParsedClientData(parsedClientData)
            setCurrentStep(2)
        } else {
            setCurrentStep(3)
        }
    };

    const getBatchProgress = () => {
        const baseUrl = process.env.REACT_APP_BE_BASE_URL;
        const evtSource = new EventSource(`${baseUrl}/${CLIENT_API.GET_BATCH_PROGRESS}/${jobId}`, {
            fetch: (input, init) =>
                fetch(input, {
                    ...init,
                    headers: {
                        ...init.headers,
                        Authorization: `Bearer ${token}`,
                    },
                }),
        });

        evtSource.onmessage = (event: MessageEvent<string>) => {
            const { current, total } = JSON.parse(event.data) as IBatchProgressParsedData;

           setProgress( Math.round((current / total) * 100))

            if(current === total) {
                evtSource.close()
            }
        }
    }

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <Preview createBulkTask={createBulkTask} />
            case 1:
                return <Sending progress={progress} />;
            case 2:
                return <Result success={false} onClickDownload={() => downloadCSV(parsedClientData)} />;
            case 3:
                return <Result success={true} />;
            default:
                return null;
        }
    };

    return (
        <div className="pageContainer flex flex-col gap-[30px] h-full">
            <h1 className="text-white text-2xl mb-[10px]">{t('BulkDocuments')}</h1>
            <div className="h-full">{renderStep()}</div>
        </div>
    );
};

export default BulkSendDocuments;
