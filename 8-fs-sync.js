const { readFileSync, writeFileSync } = require('fs');

console.log('start');

const first = readFileSync('./content/first.txt', 'utf-8');
const second = readFileSync('./content/second.txt', 'utf-8');

console.log(first, second);

// This will overwrite
writeFileSync(
    './content/new.txt',
    `This is the combination of : ${first}, ${second}`
)

// This will append(add to the end of file)
writeFileSync(
    './content/new.txt',
    'Hello world',
    {flag: 'a'}
)

console.log('done with this task');
console.log('starting the next one');