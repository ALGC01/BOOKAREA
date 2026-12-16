import {
  chapters,
  layoutSettings,
  memorySections,
  type Accent,
  type Chapter,
  type MemorySection,
  type Outfit,
} from '@/data/bookContent';
import { getFolderPhotos, type Photo } from '@/lib/photos';

export type PhotoLayout = 'full' | 'pair' | 'trio' | 'quad' | 'hero' | 'empty';

export type PageSpec = { id: string } & (
  | { kind: 'cover' }
  | { kind: 'intro' }
  | { kind: 'divider'; numeral: string; title: string; accent: Accent }
  | { kind: 'outfit'; outfit: Outfit; accent: Accent }
  | { kind: 'memory'; section: MemorySection }
  | { kind: 'photos'; heading: string; accent: Accent; photos: Photo[]; layout: PhotoLayout; objectPosition: string }
  | { kind: 'letter' }
  | { kind: 'final' }
  | { kind: 'blank' }
);

export interface NavigationEntry {
  label: string;
  pageIndex: number;
}

export interface BookPlan {
  pages: PageSpec[];
  navigation: NavigationEntry[];
  photoPageCount: number;
  photoTotal: number;
}

function layoutFor(count: number, hero: boolean): PhotoLayout {
  if (hero && count >= 2) return 'hero';
  if (count <= 1) return 'full';
  if (count === 2) return 'pair';
  if (count === 3) return 'trio';
  return 'quad';
}

export function chunkPhotos(photos: Photo[], hero = false): { photos: Photo[]; layout: PhotoLayout }[] {
  const groups: { photos: Photo[]; layout: PhotoLayout }[] = [];
  let rest = photos;
  let isFirst = true;

  while (rest.length > 0) {
    const isHeroGroup = hero && isFirst;
    let size: number;
    if (isHeroGroup) size = Math.min(layoutSettings.maxPhotosPerPage, rest.length);
    else if (rest.length === 4) size = 2;
    else size = Math.min(layoutSettings.maxPhotosPerPage, rest.length);

    const group = rest.slice(0, size);
    rest = rest.slice(size);
    groups.push({ photos: group, layout: layoutFor(group.length, isHeroGroup) });
    isFirst = false;
  }

  return groups;
}

function photoPagesFor(
  idPrefix: string,
  heading: string,
  accent: Accent,
  photos: Photo[],
  objectPosition: string,
  hero = false,
): PageSpec[] {
  if (photos.length === 0) {
    return [{ id: `${idPrefix}-empty`, kind: 'photos', heading, accent, photos: [], layout: 'empty', objectPosition }];
  }
  return chunkPhotos(photos, hero).map((group, index) => ({
    id: `${idPrefix}-${index + 1}`,
    kind: 'photos',
    heading,
    accent,
    photos: group.photos,
    layout: group.layout,
    objectPosition,
  }));
}

function outfitPages(outfit: Outfit): PageSpec[] {
  const photos = getFolderPhotos(outfit.folder);
  return [
    { id: `${outfit.id}-opening`, kind: 'outfit', outfit, accent: outfit.accent },
    ...photoPagesFor(outfit.id, outfit.title, outfit.accent, photos, outfit.photoPosition ?? 'center', outfit.heroFirstPhoto),
  ];
}

function memoryPages(section: MemorySection): PageSpec[] {
  const photos = section.folder ? getFolderPhotos(section.folder) : [];
  return [
    { id: `${section.id}-opening`, kind: 'memory', section },
    ...(section.folder ? photoPagesFor(section.id, section.title, 'rose', photos, 'center') : []),
  ];
}

export function buildBookPlan(): BookPlan {
  const pages: PageSpec[] = [
    { id: 'cover', kind: 'cover' },
    { id: 'intro', kind: 'intro' },
  ];
  const navigation: NavigationEntry[] = [{ label: 'Introduction', pageIndex: 1 }];

  const addNav = (label: string) => navigation.push({ label, pageIndex: pages.length });

  chapters.forEach((chapter: Chapter) => {
    addNav(`${chapter.numeral} · ${chapter.title}`);
    pages.push({ id: chapter.id, kind: 'divider', numeral: chapter.numeral, title: chapter.title, accent: chapter.accent });
    chapter.outfits.forEach((outfit) => pages.push(...outfitPages(outfit)));
  });

  addNav('Personal Memories');
  pages.push({ id: 'memories', kind: 'divider', numeral: 'Memories', title: 'Personal Memory Pages', accent: 'rose' });
  memorySections.forEach((section) => pages.push(...memoryPages(section)));

  addNav('Birthday Letter');
  pages.push({ id: 'letter', kind: 'letter' });

  if (pages.length % 2 === 0) pages.push({ id: 'blank-end', kind: 'blank' });
  addNav('The End');
  pages.push({ id: 'final', kind: 'final' });

  const photoPageCount = pages.filter((p) => p.kind === 'photos').length;
  const photoTotal = pages.reduce((sum, p) => (p.kind === 'photos' ? sum + p.photos.length : sum), 0);

  return { pages, navigation, photoPageCount, photoTotal };
}
