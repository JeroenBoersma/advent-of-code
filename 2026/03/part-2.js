
const rotateGrid = (grid) => {
  const rotated = [...grid.map(l => [...l].map(x => '.'))],
    max = Math.min(rotated.length, rotated[0].length),
    center = Math.floor(max / 2);

  if (max % 2 === 0) {
    throw new Error('We only rotate rotatable grids');
  }

  for (let d = 1; d < center; d++) {
    for (let y = d - 1; y < d + 1; y++) {
      for (let x = d - 1; x < d + 1; x++) {

      }
    }
  }

  return rotated;
}


console.log(rotateGrid(grid))
