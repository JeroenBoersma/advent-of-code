const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const
  createInstruction = i => {
    i = i.replace(/[\[\]]/g, '');

    let devide = false, x = 1, y = 1;
    switch (true) {
      case i === 'noop':
        return value => value;
      case i === 'bksp':
        return value => Math.floor(parseInt(value) / 10);
      case i === 'oct':
        return value => parseInt(value.toString(8));
      case i.indexOf('->') > -1:
        [x, y] = i.split('->').map(z => parseInt(z));
        return value => parseInt(value.toString().replaceAll(x, y));
      case i[0] === '/':
        devide = true
      case i[0] === '*':
        x = parseInt(i.substring(1));
        return value => Math.floor(devide ? value / x : value * x);
      default:
        x = parseInt(i);
        return value => value * 10 + x;
    }
  },
  instructions = ['[noop]', ...input[0].split(' ')].map(i => ({
    button: i,
    instruction: createInstruction(i)
  })),
  createPermutations = (instructions, depth) => {
    if (depth < 1) return [];

    instructions = [...instructions];

    let permutations = [], factor = instructions.length;

    const max = Math.pow(factor, depth);

    for (let a = 0; a < max; a++) {
      permutations.push(
        Number(a).toString(factor)
          .split('')
          .map(i => instructions[parseInt(i)])
      );
    }

    return permutations;
  },
  pressInstructions = instructions => instructions.reduce((c, i) => i.instruction(c), 0),
  tryAllInstructions = (permutations, callback) => permutations.map(p => callback(p));

console.log(
  tryAllInstructions(
    createPermutations(instructions, 3),
    pressInstructions
  )
    .reduce((c, s) => { c.indexOf(s) === -1 && c.push(s); return c; }, [])
    .sort((a,b) => a - b)
  .reduce((c, i) => c + i, 0)
)
