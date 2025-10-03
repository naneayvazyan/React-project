export interface ISummary {
    signedToday: number;
    signedThisWeek: number;
    userTasksCount: number;
    allSignedCount: number;
    clientsViewedCount: number;
}

export interface IGetFormattedTasks {
    activeDocuments: IGetActiveFormattedTasks[]
    recentActions: IGetRecentFormattedTasks[]
}

export interface IGetActiveFormattedTasks {
    id: string
    activity: {
        isDone: boolean
    }[]
    status: string,
    client: string
    name: string,
}

export interface IGetRecentFormattedTasks extends Omit<IGetActiveFormattedTasks, 'activity' | 'client'>{
    type: string
    description: string
}