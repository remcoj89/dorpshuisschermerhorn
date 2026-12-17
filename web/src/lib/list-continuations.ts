interface ListBlock {
  _type: string;
  listItem?: string;
  level?: number;
  style?: string;
}

// Portable Text can't hold text *after* a nested list inside the same list item. Such text is stored
// as its own numbered item with style "continuation". This works out which item number it continues,
// so it can be rendered without a number of its own and the numbering after it stays correct.
export function annotateListContinuations<T extends ListBlock>(blocks: T[]): (T & { continuesItem?: number })[] {
  // Item number per nesting level within the current numbered list
  let counters: number[] = [];

  return blocks.map((block) => {
    if (block._type !== 'block' || !block.listItem) {
      counters = [];
      return block;
    }
    const level = block.level ?? 1;
    if (block.listItem !== 'number') return block;

    if (block.style === 'continuation') return { ...block, continuesItem: counters[level] ?? 0 };

    counters[level] = (counters[level] ?? 0) + 1;
    counters.length = level + 1; // deeper lists start counting again
    return block;
  });
}
