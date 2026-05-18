export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export type Genre = 'House' | 'Techno' | 'Hip-Hop' | 'EDM' | 'Drum & Bass' | 'Trance' | 'Other';

export interface DJ extends CosmicObject {
  type: 'djs';
  metadata: {
    name?: string;
    bio?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    instagram_handle?: string;
    genre?: Genre | string;
  };
}

export interface Reel extends CosmicObject {
  type: 'reels';
  metadata: {
    title?: string;
    caption?: string;
    cover_image?: {
      url: string;
      imgix_url: string;
    };
    video_file?: {
      url: string;
      imgix_url: string;
    };
    featured_dj?: DJ;
    music_track?: string;
    hashtags?: string;
    event_date?: string;
    event_location?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}