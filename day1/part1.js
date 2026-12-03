import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')

const lines = inputTxt.split(/\r?\n/).filter(line => !!line)

const frequencyMap = lines
    .reduce((res, n) => {
        res[n] = (res[n] ?? 0) + 1
        return res
    }, {})

const result = Object.entries(frequencyMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((res, [n]) => res * Number(n), 1)

console.log('result', result)
console.assert(result === 112105312) 