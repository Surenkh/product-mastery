import type { AvatarColor } from '../types/auth';

const ACCEPTED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const AVATAR_SIZE_PX = 160;
const SOFT_DATA_URL_LIMIT = 28_000;
const HARD_DATA_URL_LIMIT = 45_000;

export function getUserInitials(firstName?: string, lastName?: string, email?: string): string {
  const f = (firstName ?? '').trim();
  const l = (lastName ?? '').trim();
  if (f && l) {
    return `${f[0]}${l[0]}`.toUpperCase();
  }
  if (f) {
    return f.slice(0, 2).toUpperCase();
  }
  const e = (email ?? '').trim();
  if (e) {
    const handle = e.split('@')[0] || e;
    return handle.slice(0, 2).toUpperCase();
  }
  return 'U';
}

export function getUserDisplayName(user: {
  firstName?: string;
  lastName?: string;
  email: string;
}): string {
  const full = `${(user.firstName ?? '').trim()} ${(user.lastName ?? '').trim()}`.trim();
  if (full) {
    return full;
  }
  const handle = user.email.split('@')[0]?.trim();
  return handle || 'Learner';
}

export function pickAvatarColor(seed: string): AvatarColor {
  const palette: AvatarColor[] = ['yellow', 'sky', 'lime', 'gold', 'blush', 'purple'];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Invalid image file. Try a PNG, JPG, or WebP photo.'));
    img.src = src;
  });
}

/** Center-crops an uploaded image and compresses it to <=160x160 JPEG for fast storage. */
export async function compressAvatarFile(file: File): Promise<string> {
  if (!ACCEPTED_MIME_TYPES.has(file.type)) {
    throw new Error('Please choose a JPG, PNG, or WebP image.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image is larger than 5 MB. Please choose a smaller photo.');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
  if (side <= 0) {
    throw new Error('Selected image has invalid dimensions.');
  }

  const sx = Math.floor(((img.naturalWidth || img.width) - side) / 2);
  const sy = Math.floor(((img.naturalHeight || img.height) - side) / 2);

  const canvas = document.createElement('canvas');
  canvas.width = AVATAR_SIZE_PX;
  canvas.height = AVATAR_SIZE_PX;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas image processing is unavailable in this browser.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, side, side, 0, 0, AVATAR_SIZE_PX, AVATAR_SIZE_PX);

  let dataUrl = canvas.toDataURL('image/jpeg', 0.82);
  if (dataUrl.length > SOFT_DATA_URL_LIMIT) {
    dataUrl = canvas.toDataURL('image/jpeg', 0.65);
  }
  if (dataUrl.length > HARD_DATA_URL_LIMIT) {
    throw new Error('Could not compress this photo cleanly. Please pick a simpler image.');
  }

  return dataUrl;
}
