import { useRef, useState } from 'react';
import { Camera, Upload } from 'lucide-react';

interface PhotoSlotProps {
  label: string;
  defaultPath: string;
  fileHint: string;
  customUrl?: string;
  onSelectCustom: (dataUrl: string) => void;
}

export function PhotoSlot({
  label,
  defaultPath,
  fileHint,
  customUrl,
  onSelectCustom,
}: PhotoSlotProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [staticMissing, setStaticMissing] = useState(false);

  const activeSrc = customUrl || (!staticMissing ? defaultPath : undefined);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelectCustom(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`photo-slot ${activeSrc ? 'has-image' : ''}`}>
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={label}
          className="photo-slot-thumb"
          onError={() => {
            if (!customUrl) {
              setStaticMissing(true);
            }
          }}
        />
      ) : (
        <div className="photo-slot-placeholder" aria-hidden="true">
          <Camera size={26} />
        </div>
      )}

      <div className="photo-slot-meta">
        <p className="photo-slot-title">{label}</p>
        <p className="photo-slot-hint">
          {activeSrc
            ? 'Реальное фото загружено'
            : `Место под реальное фото (${fileHint})`}
        </p>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileChange}
        />

        <button
          type="button"
          className="photo-slot-btn"
          onClick={() => inputRef.current?.click()}
        >
          <Upload size={13} aria-hidden="true" />
          <span>{activeSrc ? 'Заменить фото' : 'Примерить фото сейчас'}</span>
        </button>
      </div>
    </div>
  );
}
