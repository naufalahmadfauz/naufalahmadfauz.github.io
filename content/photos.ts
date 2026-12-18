export type Photo = {
  src: string;
  alt: string;
  category: string;
  location: string;
};

// The gallery stays unmounted until Naufal has photos to publish.
export const photos: Photo[] = [];
