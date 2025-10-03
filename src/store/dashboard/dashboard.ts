import { createApi } from '@reduxjs/toolkit/query/react';

import { customFetchBaseQuery } from 'config/customFetchBaseQuery';
import { DASHBOARD_API, TASK_API } from 'store/endpoints';

import { IGetFormattedTasks, ISummary } from './dashboadrType';
import { TASK_STATUS } from 'utils/enum';

import { IGetTasksResData, ITask, ITrack } from 'store/tasks/tasksType';

const SERVICE_PREFIX = 'dashboard';
const TASK_SERVICE_PREFIX = 'tasks';

export const dashboardApi = createApi({
    reducerPath: 'api/dashboard',
    baseQuery: customFetchBaseQuery(),
    endpoints: (builder) => ({
        //QUERY
        getSummary: builder.query<ISummary, null>({
            query: () => ({
                url: `${SERVICE_PREFIX}/${DASHBOARD_API.SUMMARY}`,
                method: 'GET',
            }),
            keepUnusedDataFor: 60,
            transformResponse: (response: IResponse<ISummary>): ISummary => {
                return response.data;
            },
        }),

        getDashboardTasks: builder.query<IGetFormattedTasks, Omit<IPaginationQuery, 'search'>>({
            query: (params) => {
                const searchParams = new URLSearchParams({
                    page: params.page.toString(),
                    limit: params.limit.toString(),
                });

                return {
                    url: `${TASK_SERVICE_PREFIX}/${TASK_API.GET_MY_TASKS}?${searchParams}`,
                    method: 'GET',
                };
            },
            keepUnusedDataFor: 5,
            transformResponse: (response: IResponse<IGetTasksResData<ITask>>): IGetFormattedTasks => {
                const { tasks } = response.data;

                const allTracks = tasks.reduce((acc: (ITrack & {fileName: string})[], curr:ITask) => {
                    return [...acc, ...[...curr.tracks.map(track => ({...track,fileName: curr.fileName}))]]
                },[])

                return {
                    activeDocuments: allTracks.map(track => ({
                        id: track.id,
                        activity: track.activity.map((activity, index) => ({
                            isDone: index === 0 || !!activity.doneAt,
                        })),
                        client: track.client.name,
                        status: TASK_STATUS[track.status].toLowerCase(),
                        name: track.fileName? track.fileName : 'Unknown.pdf',
                    })).filter(track => track.status !== 'canceled'),
                    recentActions: allTracks.map(track => ({
                        id: track.id,
                        type: `Signature ${TASK_STATUS[track.status].toLowerCase()[0].toUpperCase() + TASK_STATUS[track.status].toLowerCase().substring(1)}`,
                        description: `Document ${track.fileName ? track.fileName : 'Unknown.pdf'} ${TASK_STATUS[track.status].toLowerCase()} ${TASK_STATUS[track.status] === TASK_STATUS.sent ? 'to' : 'for'} ${track.client.name}`,
                        status: TASK_STATUS[track.status].toLowerCase(),
                        name: track.fileName? track.fileName : 'Unknown.pdf',
                    })),
                };
            },
        }),
    }),
});

export const { useGetSummaryQuery, useGetDashboardTasksQuery } = dashboardApi;