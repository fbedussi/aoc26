import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')
const map = inputTxt
    .split(/\r?\n/)
    .map(line => line.split(''))

let result = 0
for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
        if (map[y][x] === '#') {
            searchForSquare(y, x)
        }
    }
}

function searchForSquare(y, x) {
    let y2 = y
    while (y2 < map.length - 1) {
        y2++
        if (map[y2][x] === '#') {
            const side = y2 - y
            if (map[y][x + side] === '#' && map[y2][x + side] === '#') {
                result++
            }
        }
    }
}

console.log('result', result)
const expected = test ? 30 : 371
console.assert(result === expected) 