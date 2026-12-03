import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')
const input = inputTxt.split('')

const positions = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
}
const instOrder = Object.keys(positions)

const frequencyMap = input.reduce((res, x) => {
    res[x] = (res[x] ?? 0) + 1
    return res
}, {
    r: -1,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0
})

const reorderedProgram = []
let currentInst = 'r'

while (true) {
    reorderedProgram.push(currentInst)

    if (reorderedProgram.length === input.length) {
        break
    }

    currentInst = getNextInst(currentInst)
}

function getNextInst(currentInst) {
    let instToUse = currentInst
    while (frequencyMap[instToUse] === 0) {
        const currentInstIndex = positions[instToUse]
        instToUse = instOrder[currentInstIndex === 0 ? 5 : currentInstIndex - 1]
    }
    frequencyMap[instToUse]--
    return instToUse
}

const result = reorderedProgram.reduce((res, currentVal, currentIndex, arr) => {
    const prevVal = arr[currentIndex - 1]
    const prevPos = prevVal === undefined ? 0 : positions[prevVal]
    const currentPos = positions[currentVal]
    const delta = currentPos > prevPos ? currentPos - prevPos : currentPos + 6 - prevPos

    return res + delta
}, 0)

console.log('result', result)
const expected = test ? 103 : 5845
console.assert(result === expected) 