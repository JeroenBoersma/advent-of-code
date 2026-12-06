const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

const createPattern = barcode => {
  const chars = {};

  barcode.split('').map((c, i) => chars[c] === undefined && (chars[c] = i));

  delete chars['?'];

  console.log(chars);
}

createPattern(input[0])
