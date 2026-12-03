

const sortForHighestDistance = (repetition, instruction) => {
  const sorted = [];

  repetition = [...repetition];
  instruction = [...instruction];

  let current = repetition.shift(), next = '';

  while (current !== false) {
    for (let i = 0; i < instruction.length; i++) {

      if (instruction[i] === current) {
        sorted.push(current);
      } else {
        next += instruction[i];
      }
    }

    instruction = next;
    next = '';
    current = repetition.length > 0 ? repetition.pop() : false;
  }

  return sorted.join('');
};

const instruction2 = sortForHighestDistance(waypointRepetition, instruction);

console.log(calculateDistances(waypointRepetition, instruction2).slice(0, instruction2.length).reduce((c, i) => c + i, 0))
