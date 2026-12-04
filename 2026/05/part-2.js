
const
  pressInstructionsWithOverflowProtection = instructions => instructions.reduce((c, i) => {
    const next = i.instruction(c);

    if (next > 9999) return c;
    return next;
  }, 0);

// Not the solution
// console.log(
//   tryAllInstructions(
//     createPermutations(instructions, instructions.length),
//     pressInstructionsWithOverflowProtection
//   )
//     .reduce((c, s) => { c.indexOf(s) === -1 && c.push(s); return c; }, [])
//     .sort((a,b) => a - b)
//   .reduce((c, i) => c + i, 0)
// )
