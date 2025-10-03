import { IColumn } from 'types/tableTypes';
import { addDays, addMonths, addYears, addWeeks, format } from 'date-fns';


export type BillingRowType = {
    id: string;
    name?: string;
    price?: string;
    billingDate?: string;
    endDate?: string;
    status?: string;
};

export const BILLING_TABLE_COLUMN: IColumn<BillingRowType>[] = [
    { key: 'id', title: 'ID', isShow: false },
    {
        key: 'name',
        title: 'Name',
        className: '!w-[30%] max-xl:!w-[20%] max-md:!w-[200px]'
    },
    {
        key: 'price',
        title: 'Price',
        className: '!w-[20%] max-md:!w-[150px]'
    },
    {
        key: 'billingDate',
        title: 'BillingDate',
        className: '!w-[20%] max-md:!w-[150px]'
    },
    {
        key: 'endDate',
        title: 'EndDate',
        className: '!w-[20%] max-md:!w-[150px]'
    },
    {
        key: 'status',
        title: 'Status',
        className: '!w-[20%] max-md:!w-[150px]'
    },
];
// export const BILLING_TABLE_DATA: (BillingRowType | IGroupRow<BillingRowType>)[] = [

//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },
//     {
//         id: '12365462',
//         invoice: 'invoice_may_12',
//         billingDate: 'May 6, 2025',
//         plan: 'Business',
//         actions: '',
//     },

// ];

// Function to calculate end date based on interval
// const plans: IPackage[] = [
//     {
//         id: "123",
//         name: "QuickFree",
//         price: 0,
//         limit: 5,
//         description: {
//             en: 'Up to 5 trial documents per month, Unlimited templates, 10 contacts',
//             he: 'עד 5 שליחות ניסיון בחודש, תבניות ללא הגבלה, 10 אנשי קש',
//         },
//         interval: 'month',
//         contacts: 10
//     },
//     {
//         id: "456",
//         name: "QuickPro",
//         price: 67,
//         limit: 100,
//         description: {
//             en: 'Up to 5 trial documents per month, Unlimited templates, 10 contacts',
//             he: 'עד 5 שליחות ניסיון בחודש, תבניות ללא הגבלה, 10 אנשי קש',
//         },
//         interval: 'month',
//         contacts: 1000
//     },
//     {
//         id: "789",
//         name: "QuickStart",
//         price: 31,
//         limit: 25,
//         description: {
//             en: 'Up to 5 trial documents per month, Unlimited templates, 10 contacts',
//             he: 'עד 5 שליחות ניסיון בחודש, תבניות ללא הגבלה, 10 אנשי קש',
//         },
//         interval: 'month',
//         contacts: 50
//     },
//     {
//         id: "1234",
//         name: "QuickBusiness",
//         price: 154,
//         limit: 250,
//         description: {
//             en: 'Up to 5 trial documents per month, Unlimited templates, 10 contacts',
//             he: 'עד 5 שליחות ניסיון בחודש, תבניות ללא הגבלה, 10 אנשי קש',
//         },
//         interval: 'month',
//         contacts: 2500
//     },
//     {
//         id: "56789",
//         name: "QuickEnterprise",
//         price: 154,
//         limit: 1000,
//         description: {
//             en: 'Up to 5 trial documents per month, Unlimited templates, 10 contacts',
//             he: 'עד 5 שליחות ניסיון בחודש, תבניות ללא הגבלה, 10 אנשי קש',
//         },
//         interval: 'month',
//         contacts: 10000
//     },
// ];

const calculateEndDate = (createdAt: string, interval: 'month' | 'year' | 'week' | 'day'): string => {
    const startDate = new Date(createdAt);

    switch (interval) {
        case 'day':
            return addDays(startDate, 1).toISOString();
        case 'week':
            return addWeeks(startDate, 1).toISOString();
        case 'month':
            return addMonths(startDate, 1).toISOString();
        case 'year':
            return addYears(startDate, 1).toISOString();
        default:
            return startDate.toISOString();
    }
};

export const convertBillingDataToTable = (data: any): BillingRowType => {
    const endDate = calculateEndDate(data.createdAt, data.package.interval);

    return {
        id: data.id || '',
        name: data.package?.name || '',
        billingDate: format(new Date(data.createdAt), 'MMM dd, yyyy'),
        price: `$${data.package?.price || 0}`,
        endDate: format(new Date(endDate), 'MMM dd, yyyy'),
        status: data.status || '',
    };
};

