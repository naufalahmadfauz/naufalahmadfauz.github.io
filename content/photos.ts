export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
  location?: string;
};

// Only approved web copies belong here. An empty selection keeps Photos off the site.
export const photos: Photo[] = [];
export const photoCredit = "";
