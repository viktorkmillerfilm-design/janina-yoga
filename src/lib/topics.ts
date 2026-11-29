export const topics = ["yoga", "sesselyoga", "shake-the-dust", "mandala"] as const;
export type Topic = (typeof topics)[number];
export const media = (file: string) =>
  (process.env.NODE_ENV === "production" ? "/janina-yoga/media/" : "/media/") + file;
