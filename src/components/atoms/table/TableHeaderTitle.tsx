import { IconName } from 'assets/icons';
import Icon from '../Icon';

interface ITableHeaderTitle {
    icon: IconName;
    title: string;
}

const TableHaderTitle: React.FC<ITableHeaderTitle> = ({ icon, title }) => {
    return (
        <div className='flex gap-4 items-center justify-center'>
            <Icon name={icon} className='text-green-450'/>
            <h2 className='text-white text-lg'>{title}</h2>
        </div>
    );
};
export default TableHaderTitle