let count = 0;

/** An id for one element on the page, e.g. "heart-3". */
export const uniqueId = (prefix: string) => `${prefix}-${count++}`;
