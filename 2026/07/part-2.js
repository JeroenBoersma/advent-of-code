
const coords = (map => {
  const coords = {};

  Object.keys(map).map(k => {
    coords[k] = false;
    try {
      coords[k] = map[k](map);

      if (isNaN(coords[k].x) || isNaN(coords[k].y)) coords[k] = false;
    } catch (e) { }
  })

  return Object.keys(coords)
    .filter(k => coords[k] !== false)
    .map(reference => ({ ...coords[reference], reference }));
})(map);

// console.log(coords)
