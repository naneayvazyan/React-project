import { useState, useRef, useCallback, useEffect } from 'react';
import { FileText, Download } from 'lucide-react';
import { IPlacedField } from 'store/pdf/pdfTypes';
import { jsPDF } from 'jspdf';
import { EFieldType } from 'types/pdf';
import { CHECK_ICON } from 'utils/consts/checkImage';
import { useTranslation } from 'react-i18next';
import { useResponsive } from 'hooks';
interface SigningViewProps {
    pdfDocument: any;
    numPages: number;
    placedFields: IPlacedField[];
    showDownload?: boolean
}

export function SigningView({
    pdfDocument,
    numPages,
    placedFields: initialFields,
    showDownload = false
}: SigningViewProps) {
    const [fields, setFields] = useState<IPlacedField[]>(initialFields);
    const pdfViewerRef = useRef<HTMLDivElement>(null);
    const canvasRefs = useRef<{ [key: number]: HTMLCanvasElement | null }>({});
    const renderTasks = useRef<{ [key: number]: any }>({});
    const renderingPages = useRef<Set<number>>(new Set());
    const [renderedPages, setRenderedPages] = useState<Set<number>>(new Set());
    const [pagesDimensions, setPagesDimensions] = useState<{
        [key: number]: { width: number; height: number };
    }>({});
    const { t } = useTranslation();
    const { isMobile } = useResponsive();

    // Update fields when props change
    useEffect(() => {
        setFields(initialFields);
    }, [initialFields]);

    const cancelAllRenderTasks = useCallback(() => {
        Object.values(renderTasks.current).forEach((task) => {
            if (task && typeof task.cancel === 'function') {
                try {
                    task.cancel();
                } catch (error) {
                    // Ignore cancellation errors
                }
            }
        });
        renderTasks.current = {};
        renderingPages.current.clear();
    }, []);

    const renderPDFPage = useCallback(
        async (pageNumber: number, canvas: HTMLCanvasElement) => {
            if (!pdfDocument || !canvas) return;

            if (renderingPages.current.has(pageNumber)) {
                return;
            }

            renderingPages.current.add(pageNumber);

            if (renderTasks.current[pageNumber]) {
                try {
                    renderTasks.current[pageNumber].cancel();
                } catch (error) {
                    // Ignore cancellation errors
                }
                delete renderTasks.current[pageNumber];
            }

            try {
                const page = await pdfDocument.getPage(pageNumber);
                const baseViewport = page.getViewport({ scale: 1 });
                const viewport = page.getViewport({ scale: 1 });

                setPagesDimensions((prev) => ({
                    ...prev,
                    [pageNumber]: { width: baseViewport.width, height: baseViewport.height },
                }));

                canvas.height = viewport.height;
                canvas.width = viewport.width;

                const context = canvas.getContext('2d');
                if (context) {
                    context.clearRect(0, 0, canvas.width, canvas.height);

                    const renderTask = page.render({
                        canvasContext: context,
                        viewport: viewport,
                    });

                    renderTasks.current[pageNumber] = renderTask;
                    await renderTask.promise;

                    delete renderTasks.current[pageNumber];
                    renderingPages.current.delete(pageNumber);
                    setRenderedPages((prev) => new Set(prev).add(pageNumber));
                } else {
                    renderingPages.current.delete(pageNumber);
                }
            } catch (error: any) {
                delete renderTasks.current[pageNumber];
                renderingPages.current.delete(pageNumber);

                if (error.name !== 'RenderingCancelledException') {
                    console.error(`Error rendering page ${pageNumber}:`, error);
                }
            }
        },
        [pdfDocument],
    );
    const downloadCanvasAsPDF = useCallback(async () => {
        if (!pdfDocument || !canvasRefs.current) return;

        const pdf = new jsPDF();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        for (let i = 0; i < numPages; i++) {
            const canvas = canvasRefs.current[i];
            if (!canvas) continue;

            // Convert canvas to PNG data
            const imgData = canvas.toDataURL('image/png');
            const canvasRect = canvas.getBoundingClientRect();
            // Fit canvas into PDF page
            const scaleX = pageWidth / canvas.width;
            const scaleY = pageHeight / canvas.height;
            const scale = Math.min(scaleX, scaleY);

            const canvasWidthInPDF = canvas.width * scale;
            const canvasHeightInPDF = canvas.height * scale;

            const offsetX = (pageWidth - canvasWidthInPDF) / 2;
            const offsetY = (pageHeight - canvasHeightInPDF) / 2;
            // Draw canvas background
            pdf.addImage(imgData, 'PNG', offsetX, offsetY, canvasWidthInPDF, canvasHeightInPDF);
            // Draw fields on top
            initialFields.forEach((field) => {
                if (field.page !== i + 1 || !field.value) return;
                const fieldX = offsetX + field.x * canvasWidthInPDF;
                const fieldY = offsetY + field.y * canvasHeightInPDF;
                const fieldWidth = field.width * canvasWidthInPDF;
                const fieldHeight = field.height * canvasHeightInPDF;
                const absoluteHeight = field.height * canvasRect.height;
                if (field.type === EFieldType.SIGNATURE && typeof field.value === 'string') {
                    pdf.addImage(field.value, 'PNG', fieldX, fieldY, fieldWidth, fieldHeight);
                } else if (field.type === EFieldType.CHECKBOX && field.value && CHECK_ICON) {
                    pdf.addImage(CHECK_ICON, 'PNG', fieldX, fieldY, Math.max(8,fieldWidth), Math.max(9,fieldHeight));
                    // pdf.text('X', fieldX + fieldWidth / 2 - 2, isMobile ? fieldY + absoluteHeight * 0.5 : fieldY + absoluteHeight * 0.38);
                } else if (
                    (field.type === EFieldType.FREE_TEXT || field.type === EFieldType.DATE) &&
                    typeof field.value === 'string'
                ) {
                    pdf.setFontSize(Math.max(14, absoluteHeight * 0.3));
                    const text = field.type === 'date' ? formatDate(field.value) : field.value;
                    pdf.text(text, fieldX, isMobile ? fieldY + absoluteHeight * 0.5 : fieldY + absoluteHeight * 0.38);
                }
            });

            if (i < numPages - 1) {
                pdf.addPage();
            }
        }

        pdf.save('signed_document.pdf');
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pdfDocument, numPages, initialFields]);

    const setCanvasRef = useCallback(
        (pageIndex: number) => {
            return (el: HTMLCanvasElement | null) => {
                canvasRefs.current[pageIndex] = el;
                if (el && pdfDocument) {
                    const pageNumber = pageIndex + 1;
                    if (!renderedPages.has(pageNumber) && !renderingPages.current.has(pageNumber)) {
                        setTimeout(() => {
                            renderPDFPage(pageNumber, el);
                        }, 50);
                    }
                }
            };
        },
        [pdfDocument, renderPDFPage, renderedPages],
    );
    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB');
    };
    useEffect(() => {
        if (pdfDocument && Object.keys(canvasRefs.current).length > 0) {
            cancelAllRenderTasks();
            setRenderedPages(new Set());

            const renderSequentially = async () => {
                const entries = Object.entries(canvasRefs.current);
                for (let i = 0; i < entries.length; i++) {
                    const [pageIndex, canvas] = entries[i];
                    if (canvas) {
                        await new Promise((resolve) => {
                            setTimeout(async () => {
                                await renderPDFPage(Number.parseInt(pageIndex) + 1, canvas);
                                resolve(void 0);
                            }, i * 100);
                        });
                    }
                }
            };

            renderSequentially();
        }
    }, [pdfDocument, renderPDFPage, cancelAllRenderTasks]);

    useEffect(() => {
        if (pdfDocument && numPages > 0) {
            const timer = setTimeout(() => {
                for (let i = 0; i < numPages; i++) {
                    const canvas = canvasRefs.current[i];
                    if (canvas && !renderedPages.has(i + 1) && !renderingPages.current.has(i + 1)) {
                        renderPDFPage(i + 1, canvas);
                    }
                }
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [pdfDocument, numPages, renderPDFPage, renderedPages]);

    useEffect(() => {
        if (pdfDocument && Object.keys(canvasRefs.current).length > 0) {
            const timer = setTimeout(() => {
                Object.entries(canvasRefs.current).forEach(([pageIndex, canvas]) => {
                    const pageNumber = Number.parseInt(pageIndex) + 1;
                    if (
                        canvas &&
                        !renderedPages.has(pageNumber) &&
                        !renderingPages.current.has(pageNumber)
                    ) {
                        renderPDFPage(pageNumber, canvas);
                    }
                });
            }, 100);

            return () => clearTimeout(timer);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pdfDocument, renderPDFPage, renderedPages, Object.keys(canvasRefs.current).length]);

    const renderSignedField = (field: IPlacedField) => {
        if (!pdfViewerRef.current || !pagesDimensions[field.page] || !field.value) return null;

        const pageElement = pdfViewerRef.current.querySelector(
            `.pdf-page:nth-child(${field.page})`,
        ) as HTMLElement;
        const canvas = pageElement?.querySelector('canvas');

        if (!canvas) return null;
        const canvasRect = canvas.getBoundingClientRect();
        const containerRect = pdfViewerRef.current.getBoundingClientRect();
        const absoluteX = canvasRect.left - containerRect.left + field.x * canvasRect.width;
        const absoluteY = canvasRect.top - containerRect.top + field.y * canvasRect.height;
        const absoluteWidth = field.width * canvasRect.width;
        const absoluteHeight = field.height * canvasRect.height;

        return (
            <div
                key={`signed-${field.id}`}
                className='absolute cursor-pointer transition-shadow group touch-manipulation'
                style={{
                    left: absoluteX,
                    top: absoluteY,
                    width: absoluteWidth,
                    height: absoluteHeight,
                    minWidth: '20px',
                    minHeight: '20px',
                }}
            >
                <div className='relative w-full h-full  bg-transparent rounded overflow-hidden'>
                    <div
                        className='absolute inset-0 flex items-end justify-start'
                    // style={{
                    //     top: Math.max(8, absoluteHeight * 0.15),
                    //     bottom: Math.max(6, absoluteHeight * 0.12),
                    //     left: 2,
                    //     right: 2,
                    // }}
                    >
                        <img
                            src={field.value || '/placeholder.svg'}
                            alt='Signature'
                            // className='object-contain'
                            style={{
                                width: '100%',
                                height: '100%',
                                maxWidth: '100%',
                                maxHeight: '100%',
                            }}
                        />
                    </div>
                </div>
            </div>
        );
    };
    const renderUnsignedField = (field: IPlacedField) => {
        if (!pdfViewerRef.current || !pagesDimensions[field.page]) return null;

        const pageElement = pdfViewerRef.current.querySelector(
            `.pdf-page:nth-child(${field.page})`,
        ) as HTMLElement;
        const canvas = pageElement?.querySelector('canvas');

        if (!canvas) return null;

        const canvasRect = canvas.getBoundingClientRect();
        const containerRect = pdfViewerRef.current.getBoundingClientRect();
        const absoluteX = canvasRect.left - containerRect.left + field.x * canvasRect.width;
        const absoluteY = canvasRect.top - containerRect.top + field.y * canvasRect.height;
        const absoluteWidth = field.width * canvasRect.width;
        const absoluteHeight = field.height * canvasRect.height;

        // Handle different field types
        if (field.type === 'checkbox' && field.value) {
            return (
                 <div
                key={`checkbox-${field.id}`}
                className='absolute cursor-pointer transition-shadow group touch-manipulation'
                style={{
                    left: absoluteX,
                    top: absoluteY,
                    width: absoluteWidth,
                    height: absoluteHeight,
                    minWidth: '20px',
                    minHeight: '20px',
                }}
            >
                <div className='relative w-full h-full  bg-transparent rounded overflow-hidden'>
                    <div
                        className='absolute inset-0 flex items-end justify-start'
                    >
                        <img
                            src={CHECK_ICON}
                            alt='Check'
                            style={{
                                width: '100%',
                                height: '100%',
                                maxWidth: '100%',
                                maxHeight: '100%',
                            }}
                        />
                    </div>
                </div>
            </div>
            );
        }

        // Handle text and date fields with values
        if ((field.type === EFieldType.FREE_TEXT || field.type === EFieldType.DATE) && field.value) {
            return (
                <div
                    key={field.id}
                    className='absolute bg-transparent cursor-pointer transition-all touch-manipulation box-border'
                    style={{
                        left: absoluteX,
                        top: absoluteY + 2,
                        width: absoluteWidth,
                        height: absoluteHeight,
                    }}
                >
                    <div className='flex items-end h-full box-border'>
                        <span className='text-xs sm:text-sm text-black block box-border'
                            style={{ fontSize: Math.max(14, absoluteHeight * 0.3), lineHeight: Math.max(14, absoluteHeight * 0.3) + 'px' }}>
                            {field.type === EFieldType.DATE ? formatDate(field.value) : field.value}
                        </span>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className='h-full w-full flex flex-col bg-gray-50'>
            {/* Top Toolbar */}
            <div className='bg-white border-b border-gray-200 p-3 sm:p-4'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2 sm:gap-4'>
                        <h1 className='text-base sm:text-lg font-semibold'>
                            {t('Signed Document')}
                        </h1>
                        <div className='flex items-center gap-2'></div>
                    </div>
                    {
                        showDownload &&
                        <div className='flex items-center gap-2'>
                            <div
                                onClick={downloadCanvasAsPDF}
                                className='border p-2 cursor-pointer'
                            >
                                <Download className='w-4 h-4' />
                            </div>
                        </div>
                    }
                </div>
            </div>

            {/* PDF Viewer */}
            <div className='flex-1 overflow-auto'>
                {pdfDocument ? (
                    <div className='p-2 sm:p-4'>
                        <div ref={pdfViewerRef} className='relative mx-auto'>
                            {/* Render PDF Pages */}
                            {Array.from({ length: numPages }, (_, index) => (
                                <div
                                    key={index}
                                    className='pdf-page mb-3 sm:mb-5 shadow-lg bg-white'
                                >
                                    <canvas
                                        ref={setCanvasRef(index)}
                                        className='block mx-auto max-w-full h-auto'
                                    />
                                </div>
                            ))}

                            {/* Render Fields */}
                            {fields.map((field) =>
                                field.type === 'signature'
                                    ? renderSignedField(field)
                                    : renderUnsignedField(field),
                            )}
                        </div>
                    </div>
                ) : (
                    <div className='flex-1 flex items-center justify-center p-4'>
                        <div className='text-center'>
                            <FileText className='w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4' />
                            <h3 className='text-base sm:text-lg font-medium text-gray-900 mb-2'>
                                {t('No document loaded')}
                            </h3>
                            <p className='text-sm sm:text-base text-gray-500'>
                                {t('Please load a document to sign')}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
