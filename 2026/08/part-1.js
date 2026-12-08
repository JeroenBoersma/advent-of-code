const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const seed = input[0].split(': ')[1],
  passwordStart = parseInt(input[1].split(': ')[1]),
  passwordLength = parseInt(input[2].split(': ')[1]),

  createPasswordSeed = (seed, minLength) => {
    let passwordSeed = seed.split('');

    let a = 0, cpy = 1;
    while (passwordSeed.length < minLength) {

      // console.log(passwordSeed.slice(a, a + cpy).reverse())

      passwordSeed.push(...passwordSeed.slice(a, a + cpy).reverse());

      a++; cpy++;
    }

    return passwordSeed.join('');
  },

  createPassword = (seed, passwordStart, passwordLength) => {
    const passwordSeed = createPasswordSeed(seed, passwordLength + passwordStart);

    return passwordSeed.substring(passwordStart - 1, passwordStart + passwordLength - 1);
  };

console.log(createPassword(seed, passwordStart, passwordLength));
