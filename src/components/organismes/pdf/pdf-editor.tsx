import type React from 'react';
import { useState, useRef, useCallback, useEffect } from 'react';
import { SigningView } from './signing-view';
import { useActions } from 'hooks';
import Icon from '../../atoms/Icon';
import { EFieldType, IPDFEditorProps } from 'types/pdf';
import { IPlacedField } from 'store/pdf/pdfTypes';
import { useAppSelector } from 'store';
import Button from '../../atoms/Button';
import { useTranslation } from 'react-i18next';
import DiagonalBox from '../../atoms/DiagonalBox';
import { fieldTypes } from 'utils/consts/pdf';
const PDFEditor: React.FC<IPDFEditorProps> = ({
    step,
    className = '',
    isEditable = false,
    showLeftSideBar = false,
    showRightSideBar = false,
    onButtonClick,
    active = 'editor',
    showDownload = false,
    isDiagonalLines = false,
}) => {
    const [activeTab] = useState<'editor' | 'signing'>(active);
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [pdfDocument, setPdfDocument] = useState<any>(null);
    const [numPages, setNumPages] = useState<number>(0);
    const [placedFields, setPlacedFields] = useState<IPlacedField[]>([]);
    const [selectedFields, setSelectedFields] = useState<IPlacedField[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [draggedFieldType, setDraggedFieldType] = useState<string | null>(null);
    const pdfViewerRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDraggingFields, setIsDraggingFields] = useState(false);
    const canvasRefs = useRef<{ [key: number]: HTMLCanvasElement | null }>({});
    const renderTasks = useRef<{ [key: number]: any }>({});
    const renderingPages = useRef<Set<number>>(new Set());
    const [pdfJsLib, setPdfJsLib] = useState<any>(null);
    const [renderedPages, setRenderedPages] = useState<Set<number>>(new Set());
    const [pagesDimensions, setPagesDimensions] = useState<{
        [key: number]: { width: number; height: number };
    }>({});
    const [isResizing, setIsResizing] = useState(false);
    const [, setResizeHandle] = useState<string | null>(null);
    const [, setResizeStartData] = useState<{
        field: IPlacedField;
        startX: number;
        startY: number;
        startWidth: number;
        startHeight: number;
        startFieldX: number;
        startFieldY: number;
    } | null>(null);
    const [, setCurrentVisiblePage] = useState<number>(1);

    const [, setIsTextModalOpen] = useState(false);
    const [, setIsDateModalOpen] = useState(false);
    const [, setSelectedFieldForEdit] = useState<IPlacedField | null>(null);
    const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
    const [editingFieldTitle, setEditingFieldTitle] = useState<string>('');
    const { t } = useTranslation();
    const [windowSize, setWindowSize] = useState(window.innerWidth);
    const [, setHasAutoDetected] = useState(false);

    const { clearTemplateState, createNewBox, resizeBox, selectFile } = useActions();
    const { boxState, selectedFile } = useAppSelector((state) => state.pdf);
    const [deletedItem, setDeletedItem] = useState<IPlacedField[]>([]);
    const removeBox = () => {
        const lastBox = boxState.at(-1);
        if (!lastBox) return;
        setDeletedItem((prev) => [...prev, lastBox]);
        createNewBox(boxState.slice(0, -1));
    };

    const addBox = () => {
        const lastDeleted = deletedItem.at(-1);
        if (!lastDeleted) return;
        setDeletedItem((prev) => prev.slice(0, -1));
        createNewBox([...boxState, lastDeleted]);
    };

    useEffect(() => {
        setPlacedFields(boxState as any);
    }, [boxState]);
    const loadPdf = async (selectedFile: File | null) => {
        if (selectedFile && selectedFile.type === 'application/pdf' && pdfJsLib) {
            setPdfFile(selectedFile);
            selectFile(selectedFile);
            try {
                // Cancel all existing render tasks
                cancelAllRenderTasks();

                const arrayBuffer = await selectedFile.arrayBuffer();
                const pdf = await pdfJsLib.getDocument({
                    data: arrayBuffer,
                }).promise;

                setPdfDocument(pdf);
                setNumPages(pdf.numPages);
                canvasRefs.current = {};
                setRenderedPages(new Set());
                setPagesDimensions({});
                setHasAutoDetected(false);
            } catch (error) {
                alert(t('Failed to load PDF. Please try a different file.'));
            }
        } else {
            setPdfDocument(null);
        }
    };
    useEffect(() => {
        setPdfFile(selectedFile);
        loadPdf(selectedFile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedFile, pdfJsLib]);
    // Load PDF.js
    useEffect(() => {
        const loadPDFJS = async () => {
            if (typeof window !== 'undefined') {
                try {
                    const script = document.createElement('script');
                    script.src = 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.min.js';
                    script.onload = () => {
                        // @ts-ignore
                        if (window.pdfjsLib) {
                            // @ts-ignore
                            window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                                'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
                            // @ts-ignore
                            setPdfJsLib(window.pdfjsLib);
                        }
                    };
                    script.onerror = () => {
                        console.error('Failed to load PDF.js from CDN');
                    };
                    document.head.appendChild(script);
                } catch (error) {
                    console.error('Failed to load PDF.js:', error);
                }
            }
        };
        loadPDFJS();
    }, []);
    useEffect(() => {
        function handleResize() {
            setWindowSize(window.innerWidth);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    // Function to detect currently visible page based on scroll position
    const detectCurrentVisiblePage = useCallback(() => {
        if (!pdfViewerRef.current) return 1;

        // Find the scrollable container (parent with overflow-auto)
        const scrollContainer =
            pdfViewerRef.current.closest('.overflow-auto') || pdfViewerRef.current.parentElement;
        if (!scrollContainer) return 1;

        const containerRect = scrollContainer.getBoundingClientRect();
        const containerCenterY = containerRect.top + containerRect.height / 2;

        const pages = pdfViewerRef.current.querySelectorAll('.pdf-page');
        let visiblePage = 1;

        for (let i = 0; i < pages.length; i++) {
            const pageElement = pages[i] as HTMLElement;
            const pageRect = pageElement.getBoundingClientRect();

            // Check if page is visible in the center of the viewport
            if (pageRect.top <= containerCenterY && pageRect.bottom >= containerCenterY) {
                visiblePage = i + 1;
                break;
            }
        }

        return visiblePage;
    }, []);
    // Add scroll listener to track current visible page
    useEffect(() => {
        const container = pdfViewerRef.current;
        if (!container) return;

        // Find the scrollable container (parent with overflow-auto)
        const scrollContainer = container.closest('.overflow-auto') || container.parentElement;
        if (!scrollContainer) return;

        const handleScroll = () => {
            const visiblePage = detectCurrentVisiblePage();
            setCurrentVisiblePage(visiblePage);
        };

        scrollContainer.addEventListener('scroll', handleScroll);
        return () => {
            scrollContainer.removeEventListener('scroll', handleScroll);
        };
    }, [detectCurrentVisiblePage]);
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

    const handleFileUpload = useCallback(
        async (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if (file && file.type === 'application/pdf' && pdfJsLib) {
                setPdfFile(file);
                selectFile(file);
                try {
                    // Cancel all existing render tasks
                    cancelAllRenderTasks();

                    const arrayBuffer = await file.arrayBuffer();
                    const pdf = await pdfJsLib.getDocument({
                        data: arrayBuffer,
                    }).promise;

                    setPdfDocument(pdf);
                    setNumPages(pdf.numPages);
                    canvasRefs.current = {};
                    setRenderedPages(new Set());
                    setPagesDimensions({});
                } catch (error) {
                    alert(t('Failed to load PDF. Please try a different file.'));
                }
            } else if (!pdfJsLib) {
                alert(t('PDF.js is still loading. Please wait a moment and try again.'));
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [pdfJsLib, cancelAllRenderTasks],
    );

    const handleDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();
            // Check if it's a file drop or field drop
            const files = event.dataTransfer.files;
            if (files.length > 0) {
                // Handle file drop
                const file = files[0];
                if (file.type === 'application/pdf' && pdfJsLib) {
                    setPdfFile(file);
                    selectFile(file);
                    const loadPDF = async () => {
                        try {
                            cancelAllRenderTasks();
                            const arrayBuffer = await file.arrayBuffer();
                            const pdf = await pdfJsLib.getDocument({
                                data: arrayBuffer,
                            }).promise;

                            setPdfDocument(pdf);
                            setNumPages(pdf.numPages);
                            canvasRefs.current = {};
                            setRenderedPages(new Set());
                            setPagesDimensions({});
                            setHasAutoDetected(false);
                        } catch (error) {
                            alert(t('Failed to load PDF. Please try a different file.'));
                        }
                    };

                    loadPDF();
                }
                return;
            }

            // Handle field drop (existing logic)
            if (!draggedFieldType || !pdfViewerRef.current) return;

            const rect = pdfViewerRef.current.getBoundingClientRect();
            // const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const page = getPageFromPosition(y);
            // const relativePos = getRelativePositionOnPage(x, y, page);

            // Get the page dimensions and canvas element
            const pageElement = pdfViewerRef.current.querySelector(
                `.pdf-page:nth-child(${page})`,
            ) as HTMLElement;
            const canvas = pageElement?.querySelector('canvas');

            if (!canvas || !pagesDimensions[page]) return;

            const canvasRect = canvas.getBoundingClientRect();
            // const containerRect = pdfViewerRef.current.getBoundingClientRect();

            // Calculate position relative to the canvas
            const canvasX = event.clientX - canvasRect.left;
            const canvasY = event.clientY - canvasRect.top;

            // Convert to percentage of page dimensions
            const xPercent = Math.max(0, Math.min(1, canvasX / canvas.width));
            const yPercent = Math.max(0, Math.min(1, canvasY / canvas.height));

            const fieldType = fieldTypes.find((f) => f.type === draggedFieldType);
            if (!fieldType) return;

            // Define field sizes as percentages of page width/height
            const widthPercent =
                fieldType.type === 'signature' ? 0.25 : fieldType.type === 'checkbox' ? 0.03 : 0.2; // 15% or 12% of page width
            const heightPercent =
                fieldType.type === 'signature'
                    ? 0.04
                    : fieldType.type === 'checkbox'
                        ? 0.03
                        : 0.035; // 4% or 2.5% of page height
            const newField: IPlacedField = {
                id: `${fieldType.type}-${Date.now()}`,
                type: fieldType.type as EFieldType,
                title: fieldType.title,
                x: Math.max(0, Math.min(1 - widthPercent, xPercent - widthPercent / 2)),
                y: Math.max(0, Math.min(1 - heightPercent, yPercent - heightPercent / 2)),
                width: widthPercent,
                height: heightPercent,
                page,
                isSigned: false,
            };

            setPlacedFields((prev) => [...prev, newField]);
            setSelectedFields([newField]);
            handleDragEnd();
            createNewBox([...boxState, newField as any]);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [draggedFieldType, pdfJsLib, cancelAllRenderTasks],
    );
    // Mobile field tap handler
    const handleMobileFieldTap = useCallback(
        (fieldType: string) => {
            if (!pdfViewerRef.current || !pdfDocument) return;
            // Detect the currently visible page
            const currentPage = detectCurrentVisiblePage();
            setCurrentVisiblePage(currentPage);
            const fieldTypeObj = fieldTypes.find((f) => f.type === fieldType);
            if (!fieldTypeObj) return;

            const widthPercent =
                fieldTypeObj.type === 'signature'
                    ? 0.55
                    : fieldTypeObj.type === 'checkbox'
                        ? 0.02
                        : 0.45; // Larger for mobile
            const heightPercent =
                fieldTypeObj.type === 'signature'
                    ? 0.12
                    : fieldTypeObj.type === 'checkbox'
                        ? 0.08
                        : 0.09; // Larger for mobile

            const newField: IPlacedField = {
                id: `${fieldTypeObj.type}-${Date.now()}`,
                type: fieldTypeObj.type as EFieldType,
                title: fieldTypeObj.title,
                x: 0.5 - widthPercent / 2, // Center horizontally
                y: 0.3, // Place in upper third
                width: widthPercent,
                height: heightPercent,
                page: currentPage, // Use the detected current page
                isSigned: false,
            };
            // Check if there's a previously deleted item to restore
            const lastDeleted = deletedItem.at(-1);
            let updatedBoxState = [...boxState, newField];

            if (lastDeleted) {
                // Restore the previously deleted item along with the new field
                updatedBoxState = [...boxState, lastDeleted, newField];
                setDeletedItem((prev) => prev.slice(0, -1)); // Remove the restored item from deleted items
            }

            createNewBox(updatedBoxState);

            setPlacedFields((prev) => [...prev, newField]);
            setSelectedFields([newField]);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [pdfDocument, detectCurrentVisiblePage, deletedItem, boxState],
    );

    const renderPDFPage = useCallback(
        async (pageNumber: number, canvas: HTMLCanvasElement) => {
            if (!pdfDocument || !canvas) return;

            // Check if this page is already being rendered
            if (renderingPages.current.has(pageNumber)) {
                return;
            }

            // Mark this page as being rendered
            renderingPages.current.add(pageNumber);

            // Cancel any existing render task for this page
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
                const baseViewport = page.getViewport({ scale: 1 }); // Get base dimensions
                const viewport = page.getViewport({ scale: 1 });

                // Store the actual page dimensions
                setPagesDimensions((prev) => ({
                    ...prev,
                    [pageNumber]: { width: baseViewport.width, height: baseViewport.height },
                }));

                // Set canvas dimensions to match viewport
                canvas.height = viewport.height;
                canvas.width = viewport.width;

                // Set actual scale for field positioning

                const context = canvas.getContext('2d');
                if (context) {
                    // Clear the canvas
                    context.clearRect(0, 0, canvas.width, canvas.height);

                    // Create and start the render task
                    const renderTask = page.render({
                        canvasContext: context,
                        viewport: viewport,
                    });

                    // Store the render task
                    renderTasks.current[pageNumber] = renderTask;

                    // Wait for rendering to complete
                    await renderTask.promise;

                    // Clean up
                    delete renderTasks.current[pageNumber];
                    renderingPages.current.delete(pageNumber);

                    setRenderedPages((prev) => new Set(prev).add(pageNumber));
                } else {
                    renderingPages.current.delete(pageNumber);
                }
            } catch (error: any) {
                // Clean up on error
                delete renderTasks.current[pageNumber];
                renderingPages.current.delete(pageNumber);

                if (error.name !== 'RenderingCancelledException') {
                    console.error(`Error rendering page ${pageNumber}:`, error);
                }
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [pdfDocument, step, windowSize],
    );
    const setCanvasRef = useCallback(
        (pageIndex: number) => {
            return (el: HTMLCanvasElement | null) => {
                canvasRefs.current[pageIndex] = el;
                if (el && pdfDocument) {
                    // Render immediately when canvas is mounted
                    const pageNumber = pageIndex + 1;
                    if (!renderedPages.has(pageNumber) && !renderingPages.current.has(pageNumber)) {
                        // Use a small delay to ensure canvas is fully mounted
                        setTimeout(() => {
                            renderPDFPage(pageNumber, el);
                        }, 50);
                    }
                }
            };
        },
        [pdfDocument, renderPDFPage, renderedPages],
    );
    useEffect(() => {
        if (pdfDocument && Object.keys(canvasRefs.current).length > 0) {
            // Cancel all existing render tasks
            cancelAllRenderTasks();

            // Reset rendered pages
            setRenderedPages(new Set());

            // Re-render all pages sequentially
            const renderSequentially = async () => {
                const entries = Object.entries(canvasRefs.current);
                for (let i = 0; i < entries.length; i++) {
                    const [pageIndex, canvas] = entries[i];
                    if (canvas) {
                        await new Promise((resolve) => {
                            setTimeout(async () => {
                                await renderPDFPage(Number.parseInt(pageIndex) + 1, canvas);
                                resolve(void 0);
                            }, i * 100); // 100ms delay between each page
                        });
                    }
                }
            };

            renderSequentially();
        }
    }, [pdfDocument, renderPDFPage, cancelAllRenderTasks, windowSize, step]);

    // Cleanup render tasks on unmount
    useEffect(() => {
        return () => {
            cancelAllRenderTasks();
        };
    }, [cancelAllRenderTasks]);

    // Trigger initial rendering when PDF document and canvas refs are ready
    useEffect(() => {
        if (pdfDocument && numPages > 0) {
            // Wait a bit longer to ensure all canvas elements are mounted
            const timer = setTimeout(() => {
                for (let i = 0; i < numPages; i++) {
                    const canvas = canvasRefs.current[i];
                    if (canvas && !renderedPages.has(i + 1) && !renderingPages.current.has(i + 1)) {
                        renderPDFPage(i + 1, canvas);
                    }
                }
            }, 500); // Increased delay to ensure DOM is ready

            return () => clearTimeout(timer);
        }
    }, [pdfDocument, numPages, renderPDFPage, renderedPages]);

    // Force rendering when canvas refs are available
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

    const handleDragStart = useCallback((fieldType: string) => {
        setDraggedFieldType(fieldType);
        setIsDragging(true);
    }, []);

    const handleDragEnd = useCallback(() => {
        setIsDragging(false);
        setDraggedFieldType(null);
    }, []);

    const getPageFromPosition = useCallback((y: number): number => {
        if (!pdfViewerRef.current) return 1;

        const pages = pdfViewerRef.current.querySelectorAll('.pdf-page');
        let currentPage = 1;
        let accumulatedHeight = 0;

        for (let i = 0; i < pages.length; i++) {
            const pageElement = pages[i] as HTMLElement;
            const pageHeight = pageElement.offsetHeight + 20; // 20px margin between pages

            if (y >= accumulatedHeight && y < accumulatedHeight + pageHeight) {
                currentPage = i + 1;
                break;
            }
            accumulatedHeight += pageHeight;
        }

        return currentPage;
    }, []);

    // const getRelativePositionOnPage = useCallback(
    //     (x: number, y: number, page: number): { x: number; y: number } => {
    //         if (!pdfViewerRef.current) return { x: 0, y: 0 };

    //         const pages = pdfViewerRef.current.querySelectorAll('.pdf-page');
    //         const pageElement = pages[page - 1] as HTMLElement;

    //         if (pageElement) {
    //             const pageRect = pageElement.getBoundingClientRect();
    //             const containerRect = pdfViewerRef.current.getBoundingClientRect();

    //             return {
    //                 x: x - (pageRect.left - containerRect.left),
    //                 y: y - (pageRect.top - containerRect.top),
    //             };
    //         }

    //         return { x, y };
    //     },
    //     [],
    // );

    const handleFieldClick = useCallback(
        (event: React.MouseEvent, field: IPlacedField) => {
            event.stopPropagation();

            if (activeTab === 'signing') {
                // Handle different field types in signing mode
                if (field.type === 'signature') {
                    setSelectedFieldForEdit(field);
                    //setIsSignatureModalOpen(true) // Assuming setIsSignatureModalOpen is defined elsewhere
                } else if (field.type === 'freeText') {
                    setSelectedFieldForEdit(field);
                    setIsTextModalOpen(true);
                } else if (field.type === 'date') {
                    setSelectedFieldForEdit(field);
                    setIsDateModalOpen(true);
                } else if (field.type === 'checkbox') {
                    // Toggle checkbox directly
                    setPlacedFields((prev) =>
                        prev.map((f) =>
                            f.id === field.id
                                ? { ...f, value: f.value === 'checked' ? 'unchecked' : 'checked' }
                                : f,
                        ),
                    );
                }
                return;
            }

            // Editor mode selection logic
            const isCtrlPressed = event.ctrlKey || event.metaKey;

            if (isCtrlPressed) {
                setSelectedFields((prev) => {
                    const isAlreadySelected = prev.some((f) => f.id === field.id);
                    if (isAlreadySelected) {
                        return prev.filter((f) => f.id !== field.id);
                    } else {
                        return [...prev, field];
                    }
                });
            } else {
                setSelectedFields([field]);
            }
        },
        [activeTab],
    );

    const handleFieldDoubleClick = useCallback(
        (event: React.MouseEvent, field: IPlacedField) => {
            event.preventDefault();
            event.stopPropagation();

            if (activeTab === 'editor' && isEditable) {
                setEditingFieldId(field.id);
                setEditingFieldTitle(field.title);
            }
        },
        [activeTab, isEditable],
    );

    const handleTitleEditSave = useCallback(() => {
        if (editingFieldId && editingFieldTitle.trim()) {
            setPlacedFields((prev) =>
                prev.map((f) =>
                    f.id === editingFieldId ? { ...f, title: editingFieldTitle.trim() } : f,
                ),
            );

            // Update boxState as well
            const updatedBoxState = boxState.map((box: any) =>
                box.id === editingFieldId ? { ...box, title: editingFieldTitle.trim() } : box,
            );
            createNewBox(updatedBoxState);

            setEditingFieldId(null);
            setEditingFieldTitle('');
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editingFieldId, editingFieldTitle, boxState]);

    const handleTitleEditCancel = useCallback(() => {
        setEditingFieldId(null);
        setEditingFieldTitle('');
    }, []);

    const handleTitleEditKeyDown = useCallback(
        (event: React.KeyboardEvent) => {
            if (event.key === 'Enter') {
                handleTitleEditSave();
            } else if (event.key === 'Escape') {
                handleTitleEditCancel();
            }
        },
        [handleTitleEditSave, handleTitleEditCancel],
    );

    const handleContainerClick = useCallback(() => {
        setSelectedFields([]);
    }, []);

    const handleFieldsDelete = useCallback((fieldIds: string[]) => {
        setPlacedFields((prev) => prev.filter((f) => !fieldIds.includes(f.id)));
        setSelectedFields([]);
    }, []);

    const renderFieldCategories = () => {
        // Check if it's actually a mobile device, not just touch-capable
        const isMobileDevice =
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent,
            );

        return fieldTypes.map((field) => (
            <div
                key={field.id}
                className={`w-full !max-w-[230px] p-2 flex items-center justify-between gap-2 rounded-lg border border-neutral-925 cursor-pointer !min-w-[160px] max-xxl:!max-w-[160px] max-xxl:!min-w-[90px] max-xs:!max-w-[45%]`}
                draggable={!isMobileDevice} // Only disable drag on actual mobile devices
                onDragStart={() => handleDragStart(field.type)}
                onDragEnd={handleDragEnd}
                onClick={() => {
                    // On mobile, tap to add field
                    if (isMobileDevice) {
                        handleMobileFieldTap(field.type);
                    }
                }}
            >
                <div className='flex gap-2 items-center'>
                    <Icon name={field.icon} className='text-green-450' />
                    <span className='text-white text-sm font-bold'>{t(field.type)}</span>
                </div>

                <div className='cursor-grab drag-handle'>
                    <Icon name='SixDost' size='14' className='text-gray-450' />
                </div>
            </div>
        ));
    };

    const handleFieldMouseDown = useCallback(
        (event: React.MouseEvent, field: IPlacedField) => {
            event.preventDefault();
            event.stopPropagation();

            if (!pdfViewerRef.current) return;

            // If the field is not selected, select it
            const isCtrlPressed = event.ctrlKey || event.metaKey;
            const isFieldSelected = selectedFields.some((f) => f.id === field.id);

            if (!isFieldSelected) {
                if (isCtrlPressed) {
                    setSelectedFields((prev) => [...prev, field]);
                } else {
                    setSelectedFields([field]);
                }
            }

            const fieldsToMove = isFieldSelected ? selectedFields : [field];

            // Get the canvas for the field's page
            const pageElement = pdfViewerRef.current.querySelector(
                `.pdf-page:nth-child(${field.page})`,
            ) as HTMLElement;
            const canvas = pageElement?.querySelector('canvas');

            if (!canvas) return;

            // Store initial mouse position in pixels
            const startMouseX = event.clientX;
            const startMouseY = event.clientY;

            // Store initial field positions in percentages
            const initialPositions = fieldsToMove.map((f) => ({ id: f.id, x: f.x, y: f.y }));

            setIsDraggingFields(true);
            let newData: IPlacedField[] = [];
            const handleMouseMove = (e: MouseEvent) => {
                if (!canvas) return;

                // Calculate mouse movement in pixels
                const deltaMouseX = e.clientX - startMouseX;
                const deltaMouseY = e.clientY - startMouseY;

                // Convert pixel movement to percentage movement based on canvas size
                const deltaXPercent = deltaMouseX / canvas.width;
                const deltaYPercent = deltaMouseY / canvas.height;

                // Update positions for all selected fields
                setPlacedFields((prev) =>
                    prev.map((f) => {
                        const initialPos = initialPositions.find((pos) => pos.id === f.id);
                        if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                            return {
                                ...f,
                                x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                                y: Math.max(
                                    0,
                                    Math.min(1 - f.height, initialPos.y + deltaYPercent),
                                ),
                            };
                        }
                        return f;
                    }),
                );
                // Update selected fields state
                setSelectedFields((prev) =>
                    prev.map((f) => {
                        const initialPos = initialPositions.find((pos) => pos.id === f.id);
                        if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                            return {
                                ...f,
                                x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                                y: Math.max(
                                    0,
                                    Math.min(1 - f.height, initialPos.y + deltaYPercent),
                                ),
                            };
                        }
                        return f;
                    }),
                );
                newData = placedFields?.map((f) => {
                    const initialPos = initialPositions.find((pos) => pos.id === f.id);
                    if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                        return {
                            ...f,
                            x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                            y: Math.max(0, Math.min(1 - f.height, initialPos.y + deltaYPercent)),
                        };
                    }
                    return f;
                });
            };

            const handleMouseUp = () => {
                setIsDraggingFields(false);
                if (!!newData.length) {
                    createNewBox(newData);
                }
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [selectedFields],
    );

    const handleResizeMouseDown = useCallback(
        (event: React.MouseEvent, field: IPlacedField, handle: string) => {
            event.preventDefault();
            event.stopPropagation();

            if (!pdfViewerRef.current) return;

            // Get the canvas for the field's page
            const pageElement = pdfViewerRef.current.querySelector(
                `.pdf-page:nth-child(${field.page})`,
            ) as HTMLElement;
            const canvas = pageElement?.querySelector('canvas');

            if (!canvas) return;

            // Store initial resize data
            const startData = {
                field,
                startX: event.clientX,
                startY: event.clientY,
                startWidth: field.width,
                startHeight: field.height,
                startFieldX: field.x,
                startFieldY: field.y,
            };

            setResizeStartData(startData);
            setResizeHandle(handle);
            setIsResizing(true);

            const handleMouseMove = (e: MouseEvent) => {
                if (!canvas) return;

                const deltaX = e.clientX - startData.startX;
                const deltaY = e.clientY - startData.startY;

                // Convert pixel deltas to percentage deltas
                const deltaXPercent = deltaX / canvas.width;
                const deltaYPercent = deltaY / canvas.height;

                let newWidth = startData.startWidth;
                let newHeight = startData.startHeight;
                let newX = startData.startFieldX;
                let newY = startData.startFieldY;

                // Apply resize based on handle
                switch (handle) {
                    case 'nw': // Top-left
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 'ne': // Top-right
                        newWidth = Math.max(0.02, startData.startWidth + deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 'sw': // Bottom-left
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        break;
                    case 'se': // Bottom-right
                        newWidth =
                            Math.max(0.02, startData.startWidth + deltaXPercent) > 1
                                ? 1
                                : Math.max(0.02, startData.startWidth + deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        break;
                    case 'n': // Top edge
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 's': // Bottom edge
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        break;
                    case 'w': // Left edge
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        break;
                    case 'e': // Right edge
                        newWidth = Math.max(0.02, startData.startWidth + deltaXPercent);
                        break;
                }

                // Ensure field stays within bounds
                newX = Math.max(0, Math.min(1 - newWidth, newX));
                newY = Math.max(0, Math.min(1 - newHeight, newY));

                // Update the field
                setPlacedFields((prev) =>
                    prev.map((f) =>
                        f.id === field.id
                            ? { ...f, x: newX, y: newY, width: newWidth, height: newHeight }
                            : f,
                    ),
                );
                resizeBox({
                    id: field.id,
                    size: {
                        newHeight,
                        newWidth,
                        newX,
                        newY,
                    },
                });
                // Update selected fields
                setSelectedFields((prev) =>
                    prev.map((f) =>
                        f.id === field.id
                            ? { ...f, x: newX, y: newY, width: newWidth, height: newHeight }
                            : f,
                    ),
                );
            };

            const handleMouseUp = () => {
                setIsResizing(false);
                setResizeHandle(null);
                setResizeStartData(null);
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const handleFieldTouchStart = useCallback(
        (event: React.TouchEvent, field: IPlacedField) => {
            event.preventDefault();
            event.stopPropagation();
            if (!pdfViewerRef.current) return;
            const touch = event.touches[0];
            if (!touch) return;
            // If the field is not selected, select it
            const isFieldSelected = selectedFields.some((f) => f.id === field.id);
            if (!isFieldSelected) {
                setSelectedFields([field]);
            }
            const fieldsToMove = isFieldSelected ? selectedFields : [field];
            // Get the canvas for the field's page
            const pageElement = pdfViewerRef.current.querySelector(
                `.pdf-page:nth-child(${field.page})`,
            ) as HTMLElement;
            const canvas = pageElement?.querySelector('canvas');
            if (!canvas) return;
            // Store initial touch position in pixels
            const startTouchX = touch.clientX;
            const startTouchY = touch.clientY;
            // Store initial field positions in percentages
            const initialPositions = fieldsToMove.map((f) => ({ id: f.id, x: f.x, y: f.y }));
                            setIsDraggingFields(true);
                let newData: IPlacedField[] = [];
                
                // Prevent scrolling on the PDF container
                const pdfContainer = pdfViewerRef.current.closest('.overflow-auto') as HTMLElement;
                if (pdfContainer) {
                    pdfContainer.style.overflow = 'hidden';
                    pdfContainer.style.touchAction = 'none';
                }
            
            const handleTouchMove = (e: TouchEvent) => {
                e.preventDefault(); // Prevent default touch behavior
                if (!canvas) return;
                const moveTouch = e.touches[0];
                if (!moveTouch) return;
                // Calculate touch movement in pixels
                const deltaTouchX = moveTouch.clientX - startTouchX;
                const deltaTouchY = moveTouch.clientY - startTouchY;
                // Convert pixel movement to percentage movement based on canvas size
                const deltaXPercent = deltaTouchX / canvas.width;
                const deltaYPercent = deltaTouchY / canvas.height;
                // Update positions for all selected fields
                setPlacedFields((prev) =>
                    prev.map((f) => {
                        const initialPos = initialPositions.find((pos) => pos.id === f.id);
                        if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                            return {
                                ...f,
                                x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                                y: Math.max(
                                    0,
                                    Math.min(1 - f.height, initialPos.y + deltaYPercent),
                                ),
                            };
                        }
                        return f;
                    }),
                );
                setSelectedFields((prev) =>
                    prev.map((f) => {
                        const initialPos = initialPositions.find((pos) => pos.id === f.id);
                        if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                            return {
                                ...f,
                                x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                                y: Math.max(
                                    0,
                                    Math.min(1 - f.height, initialPos.y + deltaYPercent),
                                ),
                            };
                        }
                        return f;
                    }),
                );
                newData = placedFields?.map((f) => {
                    const initialPos = initialPositions.find((pos) => pos.id === f.id);
                    if (initialPos && fieldsToMove.some((selected) => selected.id === f.id)) {
                        return {
                            ...f,
                            x: Math.max(0, Math.min(1 - f.width, initialPos.x + deltaXPercent)),
                            y: Math.max(0, Math.min(1 - f.height, initialPos.y + deltaYPercent)),
                        };
                    }
                    return f;
                });
            };
            const handleTouchEnd = () => {
                setIsDraggingFields(false);
                if (!!newData.length) {
                    createNewBox(newData);
                }
                
                // Restore scrolling on the PDF container
                const pdfContainer = pdfViewerRef.current?.closest('.overflow-auto') as HTMLElement;
                if (pdfContainer) {
                    pdfContainer.style.overflow = '';
                    pdfContainer.style.touchAction = '';
                }
                
                document.removeEventListener('touchmove', handleTouchMove);
                document.removeEventListener('touchend', handleTouchEnd);
            };
            document.addEventListener('touchmove', handleTouchMove, { passive: false });
            document.addEventListener('touchend', handleTouchEnd, { passive: false });
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [selectedFields, placedFields],
    );

    const handleResizeTouchStart = useCallback(
        (event: React.TouchEvent, field: IPlacedField, handle: string) => {
            event.preventDefault();
            event.stopPropagation();
            if (!pdfViewerRef.current) return;
            const touch = event.touches[0];
            if (!touch) return;
            // Get the canvas for the field's page
            const pageElement = pdfViewerRef.current.querySelector(
                `.pdf-page:nth-child(${field.page})`,
            ) as HTMLElement;
            const canvas = pageElement?.querySelector('canvas');
            if (!canvas) return;
            // Store initial resize data
            const startData = {
                field,
                startX: touch.clientX,
                startY: touch.clientY,
                startWidth: field.width,
                startHeight: field.height,
                startFieldX: field.x,
                startFieldY: field.y,
            };
            setResizeStartData(startData);
            setResizeHandle(handle);
            setIsResizing(true);
            
            // Prevent scrolling on the PDF container
            const pdfContainer = pdfViewerRef.current.closest('.overflow-auto') as HTMLElement;
            if (pdfContainer) {
                pdfContainer.style.overflow = 'hidden';
                pdfContainer.style.touchAction = 'none';
            }
            
            const handleTouchMove = (e: TouchEvent) => {
                e.preventDefault(); // Prevent default touch behavior
                if (!canvas) return;
                const moveTouch = e.touches[0];
                if (!moveTouch) return;
                const deltaX = moveTouch.clientX - startData.startX;
                const deltaY = moveTouch.clientY - startData.startY;
                // Convert pixel deltas to percentage deltas
                const deltaXPercent = deltaX / canvas.width;
                const deltaYPercent = deltaY / canvas.height;
                let newWidth = startData.startWidth;
                let newHeight = startData.startHeight;
                let newX = startData.startFieldX;
                let newY = startData.startFieldY;
                // Apply resize based on handle
                switch (handle) {
                    case 'nw':
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 'ne':
                        newWidth = Math.max(0.02, startData.startWidth + deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 'sw':
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        break;
                    case 'se':
                        newWidth =
                            Math.max(0.02, startData.startWidth + deltaXPercent) > 1
                                ? 1
                                : Math.max(0.02, startData.startWidth + deltaXPercent);
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        break;
                    case 'n':
                        newHeight = Math.max(0.01, startData.startHeight - deltaYPercent);
                        newY = startData.startFieldY + deltaYPercent;
                        break;
                    case 's':
                        newHeight = Math.max(0.01, startData.startHeight + deltaYPercent);
                        break;
                    case 'w':
                        newWidth = Math.max(0.02, startData.startWidth - deltaXPercent);
                        newX = startData.startFieldX + deltaXPercent;
                        break;
                    case 'e':
                        newWidth = Math.max(0.02, startData.startWidth + deltaXPercent);
                        break;
                }
                newX = Math.max(0, Math.min(1 - newWidth, newX));
                newY = Math.max(0, Math.min(1 - newHeight, newY));
                setPlacedFields((prev) =>
                    prev.map((f) =>
                        f.id === field.id
                            ? { ...f, x: newX, y: newY, width: newWidth, height: newHeight }
                            : f,
                    ),
                );
                resizeBox({
                    id: field.id,
                    size: {
                        newHeight,
                        newWidth,
                        newX,
                        newY,
                    },
                });
                setSelectedFields((prev) =>
                    prev.map((f) =>
                        f.id === field.id
                            ? { ...f, x: newX, y: newY, width: newWidth, height: newHeight }
                            : f,
                    ),
                );
            };
            const handleTouchEnd = () => {
                setIsResizing(false);
                setResizeHandle(null);
                setResizeStartData(null);
                
                // Restore scrolling on the PDF container
                const pdfContainer = pdfViewerRef.current?.closest('.overflow-auto') as HTMLElement;
                if (pdfContainer) {
                    pdfContainer.style.overflow = '';
                    pdfContainer.style.touchAction = '';
                }
                
                document.removeEventListener('touchmove', handleTouchMove);
                document.removeEventListener('touchend', handleTouchEnd);
            };
            document.addEventListener('touchmove', handleTouchMove, { passive: false });
            document.addEventListener('touchend', handleTouchEnd, { passive: false });
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const renderPlacedField = (field: IPlacedField) => {
        const isSelected = selectedFields.some((f) => f.id === field.id);

        if (!pdfViewerRef.current || !pagesDimensions[field.page]) return null;

        // Get the canvas for this field's page
        const pageElement = pdfViewerRef.current.querySelector(
            `.pdf-page:nth-child(${field.page})`,
        ) as HTMLElement;
        const canvas = pageElement?.querySelector('canvas');

        if (!canvas) return null;

        // Get the actual rendered canvas dimensions (getBoundingClientRect gives us the displayed size)
        const canvasRect = canvas.getBoundingClientRect();
        const containerRect = pdfViewerRef.current.getBoundingClientRect();

        // Calculate absolute position based on canvas display size and field percentages
        const absoluteX = canvasRect.left - containerRect.left + field.x * canvasRect.width;
        const absoluteY = canvasRect.top - containerRect.top + field.y * canvasRect.height;
        const absoluteWidth = field.width * canvasRect.width;
        const absoluteHeight = field.height * canvasRect.height;

        const isSmallBox = absoluteWidth < 70;
        const isDragging = isDraggingFields && isSelected;
        return (
            <div
                key={field.id}
                className='absolute'
                style={{
                    left: absoluteX,
                    top: absoluteY,
                    width: absoluteWidth,
                    height: absoluteHeight,
                    userSelect: 'none',
                    minWidth: '20px',
                    minHeight: '20px',
                }}
            >
                {!isDiagonalLines ? (
                    <>
                        <div
                            className={`relative w-full h-full border-2 transition-all py-1 px-1 flex items-center justify-center rounded-lg cursor-pointer truncate
                            ${'border-green-450'}
                            ${(isDraggingFields || isResizing) && isSelected ? 'z-50' : ''}
                            ${isDragging ? 'dragging-field' : ''} touch-manipulation`}
                            style={{
                                backgroundColor: isSelected ? 'transparent' : '#3f3e42',
                            }}
                            onMouseDown={(e) =>
                                !isResizing && isEditable && handleFieldMouseDown(e, field)
                            }
                            onTouchStart={(e) =>
                                !isResizing && isEditable && handleFieldTouchStart(e, field)
                            }
                            onClick={(e) => !isResizing && isEditable && handleFieldClick(e, field)}
                            onDoubleClick={(e) =>
                                !isResizing && isEditable && handleFieldDoubleClick(e, field)
                            }
                        >
                            {/* Main content */}
                            <div
                                className={`flex items-center justify-between h-full px-1 !w-[calc(100%-16px)] py-1 gap-2 text-white bg-[#565559] rounded-md truncate 
                        ${isSmallBox ? '!hidden' : ''}`}
                            >
                                {editingFieldId === field.id ? (
                                    <input
                                        type='text'
                                        value={editingFieldTitle}
                                        onChange={(e) => setEditingFieldTitle(e.target.value)}
                                        onKeyDown={handleTitleEditKeyDown}
                                        onBlur={handleTitleEditSave}
                                        autoFocus
                                        className='w-full bg-transparent text-white outline-none'
                                    />
                                ) : (
                                    <span
                                        className='text-white truncate w-full text-center'
                                        style={{ fontSize: Math.max(14, absoluteHeight * 0.3) }}
                                    >
                                        {field.title}
                                    </span>
                                )}
                            </div>

                            {isSelected && (
                                <>
                                    {/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                                        navigator.userAgent,
                                    ) ? (
                                        <div
                                            className='absolute w-6 h-6 bg-green-450 border border-green-450 rounded-full cursor-se-resize pointer-events-auto right-0 bottom-0 z-50'
                                            style={{ right: -8, bottom: -8 }}
                                            onTouchStart={(e) =>
                                                handleResizeTouchStart(e, field, 'se')
                                            }
                                        />
                                    ) : (
                                        <div
                                            className='absolute w-3 h-3 bg-green-450 border border-green-450 rounded-sm cursor-se-resize pointer-events-auto'
                                            style={{ right: -6, bottom: -6 }}
                                            onMouseDown={(e) =>
                                                handleResizeMouseDown(e, field, 'se')
                                            }
                                        />
                                    )}
                                </>
                            )}
                        </div>
                        {isSelected && isEditable && (
                            <div
                                className='absolute -top-5 right-0 cursor-pointer z-[60]'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleFieldsDelete([field.id]);
                                    setDeletedItem((prev) => [...prev, field]);
                                    const updatedBoxState = boxState.filter(
                                        (box: any) => box.id !== field.id,
                                    );
                                    createNewBox(updatedBoxState);
                                }}
                                title='Delete field'
                            >
                                <Icon name='Close' size='18' className='text-black' />
                            </div>
                        )}
                        {isSmallBox && (
                            <div
                                className='absolute -bottom-4 left-0 right-0 text-start z-[60]'
                                style={{ fontSize: '10px' }}
                            >
                                <span className='text-black text-xs w-max block'>
                                    {field.title}
                                </span>
                            </div>
                        )}
                    </>
                ) : (
                    <DiagonalBox
                        className=''
                        lineColor={field.type === EFieldType.SIGNATURE ? 'red' : 'blue'}
                        lineWidth={2}
                        style={{
                            width: absoluteWidth,
                            height: absoluteHeight,
                        }}
                    />
                )}
            </div>
        );
    };
    const RightSideBar = () => {
        return (
            <div className='text-white flex flex-col gap-[10px] mt-[30px] !min-w-[100px] max-xs:flex-row max-xs:mt-0'>
                <div
                    className='w-10 h-10 p-2 rounded-lg border border-neutral-925 text-white cursor-pointer'
                    onClick={() => removeBox()}
                >
                    <Icon name='ArrowReturnLeft' size='24' />
                </div>
                <div
                    className='w-10 h-10 p-2 rounded-lg border border-neutral-925 text-white cursor-pointer'
                    onClick={() => addBox()}
                >
                    <Icon name='ArrowReturnRight' size='24' />
                </div>
                <div
                    className='w-10 h-10 p-2 rounded-lg border border-neutral-925 text-red-750 cursor-pointer'
                    onClick={() => {
                        clearTemplateState();
                        setHasAutoDetected(false);
                    }}
                >
                    <Icon name='RecycleBin' />
                </div>
            </div>
        );
    };
    // Show signing view if signing tab is active
    if (activeTab === 'signing') {
        return (
            <SigningView
                pdfDocument={pdfDocument}
                numPages={numPages}
                placedFields={boxState as any}
                showDownload={showDownload}
            />
        );
    }
    if (!pdfDocument) {
        return (
            <div className='h-full flex flex-col'>
                <div className='h-full flex items-center justify-center p-4'>
                    <div className='flex flex-col items-center justify-center gap-[60px]'>
                        <h2 className='text-2xl text-white max-sm:text-center'>
                            {t('Upload File')}
                        </h2>
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            onDrop={handleDrop}
                            onDragOver={(e) => e.preventDefault()}
                            className={`border-dashed-custom min-h-[200px] w-full flex flex-col items-center justify-center gap-6 px-[53px] py-[50px] bg-transparent cursor-pointer`}
                        >
                            <input
                                id='file-upload'
                                type='file'
                                className='hidden'
                                ref={fileInputRef}
                                accept='.pdf'
                                onChange={handleFileUpload}
                            />

                            {pdfFile ? (
                                <>
                                    <Icon
                                        name={'DocumentCheck'}
                                        size='60'
                                        className='text-green-450'
                                    />
                                    <p className='text-sm font-medium text-gray-450'>
                                        {pdfFile.name}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <Icon name={'Upload'} size='60' className='text-green-450' />
                                    <p className='text-sm font-medium text-gray-450 text-center'>
                                        {t('DragAndDropPDF')}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`h-full w-full flex lg:flex-row bg-transparent max-xxl:!flex-col max-xxl:items-start max-xxl:justify-start relative max-xs:gap-2 ${className}`}
        >
            {/* Left Sidebar - Field Library (Desktop) */}
            {showLeftSideBar && (
                <div className='w-full h-max mt-[60px] !min-w-[230px] !max-w-[230px] bg-gray-950 p-4 border border-gray-900 rounded-[20px] flex flex-col gap-8 max-xxl:!max-w-max max-xxl:mt-0 max-xs:!max-w-max max-xs:p-2 max-xs:gap-2'>
                    <p className='text-white font-bold text-base leading-[19px] text-center'>
                        {t('AddDocument')}
                    </p>
                    <div className='flex flex-col gap-5 max-xxl:flex-row max-md:flex-wrap'>
                        {renderFieldCategories()}
                    </div>
                </div>
            )}
            {/* Right Sidebar - Field Library (Mobile) */}
            <div className='hidden max-xs:block '>{showRightSideBar && <RightSideBar />}</div>
            {/* Main Content Area */}
            <div className='flex gap-[30px] max-sm:overflow-auto h-full w-full'>
                <div className='flex flex-col h-full bg-white min-h-0 w-full'>
                    {/* PDF Viewer */}
                    <div className='h-full w-full bg-gray-100 overflow-auto' dir='ltr'>
                        <div className='p-2 sm:p-4 bg-white'>
                            <div
                                ref={pdfViewerRef}
                                className={`relative mx-auto ${
                                    isDraggingFields || isResizing ? 'select-none' : ''
                                }`}
                                onDrop={handleDrop}
                                onDragOver={(e) => e.preventDefault()}
                                onClick={handleContainerClick}
                            >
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

                                {/* Placed Fields */}
                                {placedFields?.map(renderPlacedField)}
                                {/* Drop Zone Indicator */}
                                {isDragging && (
                                    <div className='absolute inset-0 bg-blue-100 bg-opacity-50 border-2 border-dashed border-green-450 flex items-center justify-center'>
                                        <div className='text-green-450 font-medium'>
                                            {t('Drop field here')}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='max-xs:hidden'>
                    {/* Right Sidebar */}
                    {showRightSideBar && <RightSideBar />}
                </div>
            </div>
            {onButtonClick && pdfDocument && !!boxState?.length && (
                <div className='absolute right-5 bottom-5'>
                    <Button
                        label={t('Continue')}
                        rightIcon='ArrowRight'
                        className='w-max'
                        onClick={() => onButtonClick()}
                    />
                </div>
            )}
        </div>
    );
};

export default PDFEditor;