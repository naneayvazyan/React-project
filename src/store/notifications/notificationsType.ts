export interface IUpdateNotification {
    success: boolean
    updatedCount: number
}

export interface INotification {
    id:        string;
    userId:    string;
    taskId:    string;
    message:   string;
    read:      boolean;
    createdAt: string;
    sentTime:  null;
    fileId:    string;
    file:      IFile;
    tracks:    ITrack[];
}

export interface IFile {
    id:        string;
    path:      string;
    name:      string;
    folderId:  null;
    createdAt: string;
}

export interface ITrack {
    id:        string;
    status:    string;
    fromId:    string;
    toId:      string;
    taskId:    string;
    createdAt: string;
    from:      IFrom;
}

export interface IFrom {
    id:             string;
    name:           string;
    surname:        string;
    email:          string;
    phoneNumber:    string;
    password:       string;
    subscriptionId: null;
    signature:      null;
    isVerified:     boolean;
    isAdmin:        boolean;
    createdAt:      string;
}
