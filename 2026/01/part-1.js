const input = document.body.firstChild.innerText.split('\n').filter(l => l.length);

console.log(Object.entries(input.map(n => parseInt(n)).sort().reverse().reduce((c, i) => {c[i] = c[i] ? c[i]+1 : 1; return c}, {})).sort((a, b) => b[1] - a[1]).slice(0, 3).reduce((c, i) => c*parseInt(i[0]), 1))
