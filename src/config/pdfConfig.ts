import { pdfjs } from 'react-pdf';

const configurePDFWorker = () => {
    if (typeof window !== 'undefined') {
        const workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;
        pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
    }
};
configurePDFWorker();

export { pdfjs, configurePDFWorker }; 