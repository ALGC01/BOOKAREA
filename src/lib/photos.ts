import rawManifest from '@/data/imageManifest.json';

export interface ManifestImage {
  file: string;
  src: string;
}

export interface ManifestFolder {
  folder: string;
  exists: boolean;
  images: ManifestImage[];
  invalid: string[];
}

export interface ImageManifest {
  generatedAt: string;
  totalPhotographs: number;
  missingFolders: string[];
  folders: ManifestFolder[];
}

export const manifest = rawManifest as ImageManifest;

export interface Photo {
  src: string;
  alt: string;
}

export function photoUrl(relativePath: string): string {
  return `${import.meta.env.BASE_URL}images/${relativePath}`;
}

export function getFolderPhotos(folder: string): Photo[] {
  const entry = manifest.folders.find((f) => f.folder === folder);
  if (!entry) return [];
  return entry.images.map((image) => ({
    src: photoUrl(image.src),
    alt: image.file.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
  }));
}
