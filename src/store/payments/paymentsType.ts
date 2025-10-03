import { IUserResData } from '../auth/authType';

export interface IPackage {
  id: string;
  name: string;
  price: number;
  limit: number;
  description: {
    en:string;
    he:string
  };
  interval: 'month' | 'year' | 'week' | 'day';
  users?: IUserResData[];
  createdAt?: Date;
  contacts:number
}
export interface IGetHistory {
    page: number;
    limit: number;
}
