import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')
const map = inputTxt
    .split(/\r?\n/)
    .map(line => line.split(''))

let result = 0
const counted = {}

for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
        if (map[y][x] === '#') {
            searchForSquare(y, x)
        }
    }
}

function searchForSquare(y, x) {
    for (let y2 = y + 1; y2 < map.length; y2++) {
        for (let x2 = 0; x2 < map[0].length; x2++) {
            if ((y2 !== y || x2 !== x) && map[y2][x2] === '#') {
                const sideY = y2 - y
                const sideX = x2 - x
                const y3 = y2 - sideX
                const x3 = x2 + sideY
                const y4 = y2 - sideX - sideY
                const x4 = x2 + sideY - sideX
                if (map[y3]?.[x3] === '#' && map[y4]?.[x4] === '#') {
                    const key = [
                        [y, x],
                        [y2, x2],
                        [y3, x3],
                        [y4, x4]
                    ].map(coord => coord.join('_')).sort().join()
                    if (!counted[key]) {
                        counted[key] = true
                        result++
                    }
                }
            }
        }
    }
}

console.log('result', result)
const expected = test ? 196 : 1907
console.assert(result === expected) 