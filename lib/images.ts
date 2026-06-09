const U = "https://images.unsplash.com";
const params = (w: number) => `?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  roofer: `${U}/photo-1632759145351-1d592919f522${params(1100)}`,
  house1: `${U}/photo-1605276374104-dee2a0ed3cd6${params(900)}`,
  house2: `${U}/photo-1592595896551-12b371d546d5${params(900)}`,
  house3: `${U}/photo-1558036117-15d82a90b9b1${params(900)}`,
} as const;
