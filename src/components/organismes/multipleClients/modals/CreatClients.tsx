import React, { useEffect, useState } from 'react';
import { EventSource } from 'eventsource'

import { CLIENT_API } from 'store/endpoints';
import { useAuth, useModalContext } from 'hooks';

import { ProgressBar, Icon } from 'components';

import { MODAL_CONTEXT_KEY, TMultiClientModal } from 'layouts/provider/type';
import { IBatchProgressParsedData, ICreateClients } from 'types/clients';
import { useTranslation } from 'react-i18next';

const CreateClients: React.FC = () => {
    const { dataForModals }: IUseModalContext<ICreateClients, TMultiClientModal> = useModalContext(MODAL_CONTEXT_KEY.MULTI_CLIENTS);
    const { maxClients, jobId } = dataForModals;

    const { token } = useAuth()
    const { t: t1 } = useTranslation();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        getBatchProgress()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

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

            setCurrent(current)

            if (current === total) {
                evtSource.close()
            }
        }
    }

    return (
        <div className="w-full h-full flex flex-col relative z-[5] pt-[40px] pb-[40px] max-sm:px-[30px]">
            <div className="flex flex-col gap-10 items-center">
                <Icon name="FileTwo" size="100px" color="#17A25F" />
            </div>
            <ProgressBar className="mt-[30px]" label={t1("Creating clients...")} current={current} max={maxClients} />
        </div>
    );
};

export default CreateClients;
