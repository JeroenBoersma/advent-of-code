const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const
  waypointRepetition = 'roygbv',
  instruction = input[0],

  calculateDistances = (repetition, instruction) => {
    const program = instruction.split('').filter(x => x.trim().length > 0),
      distance = [];

    const waypoints = ((repetition) => {
      let p = 0;
      return {
          next: () => repetition[p++%repetition.length]
        }
    })(repetition);

    // Skip first
    waypoints.next();

    for (let p = 1, c = 0; c < program.length; c++) {
      const code = program[c % program.length];

      while (waypoints.next() !== code) {
        p++;
      }

      distance.push(p);
      p = 1;
    }

    return distance;
  };

console.log(calculateDistances(waypointRepetition, instruction).slice(0, instruction.length).reduce((c, i) => c + i, 0))
