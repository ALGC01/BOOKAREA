import { useEffect, useMemo, useState } from 'react';
import { buildBookPlan } from '@/lib/buildBookPages';
import { manifest, photoUrl } from '@/lib/photos';

type LoadState = 'loaded' | 'failed';

export default function ImageValidationPanel() {
  const [open, setOpen] = useState(false);
  const [loadStates, setLoadStates] = useState<Record<string, LoadState> | null>(null);
  const plan = useMemo(() => buildBookPlan(), []);
  const allSources = useMemo(
    () => manifest.folders.flatMap((folder) => folder.images.map((image) => photoUrl(image.src))),
    [],
  );

  useEffect(() => {
    if (!open || loadStates) return;
    let cancelled = false;
    Promise.all(
      allSources.map(
        (src) =>
          new Promise<[string, LoadState]>((resolve) => {
            const image = new Image();
            image.onload = () => resolve([src, 'loaded']);
            image.onerror = () => resolve([src, 'failed']);
            image.src = src;
          }),
      ),
    ).then((entries) => {
      if (!cancelled) setLoadStates(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [open, loadStates, allSources]);

  const loadedCount = loadStates ? Object.values(loadStates).filter((s) => s === 'loaded').length : 0;
  const failedCount = loadStates ? allSources.length - loadedCount : 0;

  return (
    <div className="fixed bottom-4 right-4 z-50 font-body text-xs text-ink">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="rounded-full bg-wine-700 px-4 py-2 uppercase tracking-[0.2em] text-ivory shadow-lg"
      >
        {open ? 'Close image check' : 'Image check (dev)'}
      </button>

      {open && (
        <div className="mt-2 max-h-[70vh] w-[min(92vw,380px)] overflow-y-auto rounded-xl bg-paper p-4 shadow-2xl ring-1 ring-gold-500/40">
          <dl className="grid grid-cols-2 gap-2">
            <Stat label="Photos discovered" value={manifest.totalPhotographs} />
            <Stat label="Photos loaded" value={loadStates ? loadedCount : 'checking...'} />
            <Stat label="Failed to load" value={loadStates ? failedCount : '-'} />
            <Stat label="Book pages generated" value={plan.pages.length} />
            <Stat label="Photo pages" value={plan.photoPageCount} />
            <Stat label="Missing folders" value={manifest.folders.filter((f) => !f.exists).length} />
          </dl>

          <h3 className="mt-4 font-semibold uppercase tracking-[0.15em] text-wine-700">Folders</h3>
          <ul className="mt-2 space-y-2">
            {manifest.folders.map((folder) => (
              <li key={folder.folder} className="rounded-md border border-gold-500/30 p-2">
                <div className="flex justify-between gap-2">
                  <span className="break-all font-medium">{folder.folder}</span>
                  <span className="shrink-0">{folder.exists ? folder.images.length : 'missing'}</span>
                </div>
                {folder.images.map((image) => {
                  const state = loadStates?.[photoUrl(image.src)];
                  return (
                    <div key={image.src} className="mt-1 flex justify-between gap-2 text-[11px] text-ink/80">
                      <span className="break-all">{image.file}</span>
                      <span className="shrink-0">{state ? (state === 'loaded' ? 'loaded' : 'FAILED') : '...'}</span>
                    </div>
                  );
                })}
                {folder.invalid.length > 0 && (
                  <p className="mt-1 text-[11px] text-wine-700">Invalid files: {folder.invalid.join(', ')}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-md bg-ivory p-2">
      <dt className="text-[10px] uppercase tracking-[0.12em] text-ink/70">{label}</dt>
      <dd className="font-semibold text-wine-700">{value}</dd>
    </div>
  );
}
