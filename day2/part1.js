import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')

const positions = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}

const result = inputTxt.split('').reduce((res, currentVal, currentIndex, arr) => {
    const prevVal = arr[currentIndex - 1]
    const prevPos = prevVal === undefined ? 0 : positions[prevVal]
    const currentPos = positions[currentVal]
    const delta = currentPos > prevPos ? currentPos - prevPos : currentPos + 6 - prevPos

    return res + delta
}, 0)

console.log('result', result)
const expected = test ? 11 : 3568
console.assert(result === expected) 