import { createBucketClient } from '@cosmicjs/sdk'
import { DJ, Reel } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getReels(): Promise<Reel[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'reels' })
      .depth(1);
    const reels = response.objects as Reel[];
    return reels.sort((a, b) => {
      const dateA = new Date(a.metadata?.event_date || a.created_at).getTime();
      const dateB = new Date(b.metadata?.event_date || b.created_at).getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch reels');
  }
}

export async function getReel(slug: string): Promise<Reel | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'reels', slug })
      .depth(1);
    return response.object as Reel;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch reel');
  }
}

export async function getDJs(): Promise<DJ[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'djs' })
      .depth(1);
    return response.objects as DJ[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch DJs');
  }
}

export async function getDJ(slug: string): Promise<DJ | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'djs', slug })
      .depth(1);
    return response.object as DJ;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch DJ');
  }
}