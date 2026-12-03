const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const
  grid = input.map(l => l.split('').filter(c => c.length > 0)).filter(l => l.length > 0),
  findSquares = (grid) => {
    const squares = [],
      max = Math.min(grid.length, grid[0].length);

    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x] === '#') {
          // tree

          const limit = Math.min(max - y, max - x);

          // console.log(y, x, limit, max);

          // find squares
          for (let s = 1; s < limit; s++) {
            if (grid[y][x] + grid[y+s][x] + grid[y][x+s] + grid[y+s][x+s] === '####') {
              // whoohoo
              squares.push({x, y, s});
            }
          }
        }
      }
    }

    return squares;
  }

console.log(findSquares(grid).length)
