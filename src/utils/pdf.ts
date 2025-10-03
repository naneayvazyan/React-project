// @ts-ignore
import html2pdf from 'html2pdf.js';
const createPDFWithBoxes = async (
    pdfRef: React.RefObject<HTMLDivElement>,
): Promise<File | undefined> => {
    if (!pdfRef.current) return;

    const element = pdfRef.current;

    const opt = {
        margin: 0,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 4, useCORS: true },
        jsPDF: { unit: 'pt', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    const pdfBlob: Blob = await html2pdf().set(opt).from(element).outputPdf('blob');

    const pdfFile = new File([pdfBlob], 'document.pdf', { type: 'application/pdf' });

    return pdfFile;
};

export { createPDFWithBoxes };
