function chunk(arr, size) {
  if (arr.length === 0) {
    return [];
  }

  if (!Number.isInteger(size) || size <= 0) {
    return [];
  }

  const result = arr.reduce((chunks, current, index) => {
    if (index % size === 0) {
      chunks.push([current]);
    } else {
      chunks[chunks.length - 1].push(current);
    }
    return chunks;
  }, []);

  return result;
}
