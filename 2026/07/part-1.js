const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const search = 'SHOVEL',
  instructions = input.map(l => l.split(' is '))
    .map(l => {
      let s = l[0], callback;

      if (l[1].indexOf('between ') > -1) {
        // needs references
        callback = (c => {

          const [relA, relB] = c.split('between ')[1].split(' and ').map(x => x.trim())

          return map => {
            const A = map[relA](map),
              B = map[relB](map);

            const x = Math.floor((A.x + B.x) / 2),
              y = Math.floor((A.y + B.y) / 2);

            return { x, y };
          }
        })(l[1]);
      } else if (l[1].indexOf(' from ') > -1) {
        // relative
        callback = (c => {

          const [relXY, rel] = c.split(' from '),
            [relX, relY] = relXY.split(',').map(i => parseInt(i.replace('+', '')));

          return map => {
            let x, y;

            if (map[rel] === undefined) {
              x = y = 0;
            } else {
              [x, y] = Object.values(map[rel](map));
              x += relX;
              y += relY;
            }

            return { x, y }
          }
        })(l[1]);
      } else if (l[1].indexOf('at ') > -1) {
        // absolute
        callback = (c => {
          const [x, y] = c.split('at ')[1].split(',').map(i => parseInt(i));

          return map => {
            return {
              x, y
            }
          }
        })(l[1])
      }

      return {
        'reference': s,
        'getCoords': map => {
          const result = callback(map)
          console.log(s, result)
          return result
        }
      }
    }),
  createMap = instructions => {
    const map = {};

    instructions.map(i => {
      map[i.reference] = i.getCoords;
    })

    return map;
  },
  map = createMap(instructions)

console.log(map[search](map))
