import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { IconName } from 'assets/icons';
import { useTranslation } from 'react-i18next';

interface IUploadInput {
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
  accept?: ".pdf" | ".csv";
  multiple?: boolean;
  placeholder?: string;
  iconUploadName?: IconName;
  iconSuccessName?: IconName;
  disabled?: boolean;
  onFileSelect?: (file: File) => void;
  className?: string;
  maxFileSizeMB?: number;
}

const UploadInput: React.FC<IUploadInput> = ({
  file,
  setFile,
  accept = '.pdf',
  multiple = false,
  placeholder = 'DragAndDropPDF',
  iconUploadName = 'Upload',
  iconSuccessName = 'DocumentCheck',
  disabled = false,
  onFileSelect,
  className = '',
  maxFileSizeMB,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(file);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation()
  const handleFile = (file: File) => {
    if (maxFileSizeMB && file.size > maxFileSizeMB * 1024 * 1024) {
      setError(`File size exceeds ${maxFileSizeMB}MB limit.`);
      return;
    }
    setError(null);
    setSelectedFile(file);
    setFile(file);
    onFileSelect?.(file);
  };

  useEffect(() => {
    setSelectedFile(file);
    if (!file && inputRef.current) {
      inputRef.current.value = '';
    }
  }, [file]);


  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;

    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onClick={() => !disabled && inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={`border-dashed-custom min-h-[200px] w-full flex flex-col items-center justify-center gap-6 px-[53px] py-[50px] bg-transparent ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${className}`}
    >
      <input
        ref={inputRef}
        id="file-upload"
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleChange}
      />

      {selectedFile ? (
        <>
          <Icon name={iconSuccessName} size="60" className="text-green-450" />
          <p className="text-sm font-medium text-gray-450">{selectedFile.name}</p>
        </>
      ) : (
        <>
          <Icon name={iconUploadName} size="60" className="text-green-450" />
          <p className="text-sm font-medium text-gray-450 text-center">{t(placeholder)}</p>
        </>
      )}

      {error && (
        <p className="text-xs text-red-500 mt-2 text-center">{error}</p>
      )}
    </div>
  );
};

export default UploadInput;
