/** The number of words in a text. Spaces, tabs and line ends separate words. */
export const countWords = (text) => text.split(/\s+/).filter(Boolean).length;
