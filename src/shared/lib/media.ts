/** Videos are stored in the same fields as pictures; the file ending tells them apart. */
export const isVideo = (url: string | null | undefined): boolean => /\.(mp4|webm)([?#].*)?$/i.test((url ?? '').trim())

/** The picture shown when the pointer is over a product card (videos are skipped). */
export const secondPicture = (urls: string[] | undefined): string | undefined => urls?.slice(1).find((u) => !isVideo(u))
