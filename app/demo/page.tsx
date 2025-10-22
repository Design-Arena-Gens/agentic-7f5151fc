"use client";

import { useRef, useState } from 'react';
import Image from 'next/image';

type MenuItem = {
  id: string;
  originalName: string;
  translatedName: string;
  description: string;
  origin?: string;
  allergens?: string[];
  imageUrl: string;
};

export default function DemoPage() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'done' | 'error'>('idle');
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onPick() {
    inputRef.current?.click();
  }

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setItems(null);

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    setStatus('uploading');
    const formData = new FormData();
    formData.append('image', file);

    try {
      setStatus('analyzing');
      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('Failed to analyze image');
      const data = (await res.json()) as { items: MenuItem[] };
      setItems(data.items);
      setStatus('done');
    } catch (err: any) {
      setError(err?.message ?? 'Something went wrong.');
      setStatus('error');
    }
  }

  return (
    <div className="container-responsive py-8">
      <h1 className="text-2xl font-semibold">Try the Demo</h1>
      <p className="mt-2 text-slate-600">Upload a photo of a menu to see translations and explanations.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="card p-4">
          <div className="rounded-lg border border-dashed p-4 text-center">
            {previewUrl ? (
              <Image src={previewUrl} alt="Preview" width={1200} height={1200} className="mx-auto max-h-96 w-auto rounded-md object-contain" />
            ) : (
              <div className="py-10 text-slate-500">
                <div className="text-4xl">📷</div>
                <p className="mt-2">Tap to upload or scan a menu</p>
              </div>
            )}
            <div className="mt-4">
              <button className="btn-primary" onClick={onPick} disabled={status === 'uploading' || status === 'analyzing'}>
                {status === 'uploading' ? 'Uploading…' : status === 'analyzing' ? 'Analyzing…' : 'Upload Photo'}
              </button>
              <input ref={inputRef} className="hidden" type="file" accept="image/*" onChange={onFileChange} />
            </div>
            <p className="mt-3 text-xs text-slate-500">Supported: JPG, PNG. Images are processed transiently for the demo.</p>
          </div>
        </div>

        <div>
          <div className="card p-4">
            <h2 className="text-lg font-semibold">Results</h2>
            {status === 'idle' && (
              <p className="mt-2 text-sm text-slate-600">No image yet. Upload a photo to begin.</p>
            )}
            {status !== 'idle' && (
              <Progress status={status} />
            )}
            {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
          </div>

          {items && (
            <div className="mt-4 grid gap-3">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Progress({ status }: { status: 'idle' | 'uploading' | 'analyzing' | 'done' | 'error' }) {
  const steps = [
    { key: 'uploading', label: 'Upload' },
    { key: 'analyzing', label: 'Analyze' },
    { key: 'done', label: 'Complete' },
  ] as const;
  const currentIndex = status === 'idle' ? -1 : status === 'error' ? 1 : steps.findIndex((s) => s.key === status);

  return (
    <div className="mt-3">
      <div className="flex items-center gap-2">
        {steps.map((s, idx) => (
          <div key={s.key} className="flex items-center gap-2">
            <div
              className={`h-2 w-16 rounded-full ${idx <= currentIndex ? 'bg-blue-600' : 'bg-slate-200'}`}
              aria-label={s.label}
            />
            {idx < steps.length - 1 && <div className="text-slate-300">›</div>}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-600">{status === 'error' ? 'There was an error analyzing the image.' : status === 'idle' ? 'Waiting for upload.' : status === 'uploading' ? 'Uploading image…' : status === 'analyzing' ? 'Analyzing menu…' : 'Done!'}</p>
    </div>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card overflow-hidden">
      <button className="flex w-full items-center gap-3 p-3 text-left" onClick={() => setOpen((v) => !v)}>
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
          <Image src={item.imageUrl} alt={item.translatedName} fill className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-slate-500">{item.originalName}</p>
              <p className="font-medium">{item.translatedName}</p>
            </div>
            <div className="text-slate-400">{open ? '▲' : '▼'}</div>
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{item.description}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.origin && <span className="badge">{item.origin}</span>}
            {item.allergens?.map((a) => (
              <span key={a} className="badge badge-amber">{a}</span>
            ))}
          </div>
        </div>
      </button>
      {open && (
        <div className="border-t p-3 text-sm text-slate-700">
          <p>{item.description}</p>
        </div>
      )}
    </div>
  );
}
