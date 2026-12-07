import fs from 'node:fs'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const lines = inputTxt.split(/\r?\n/).filter(line => !!line)

const instructions = lines.reduce((result, line) => {
    const [id, inst] = line.trim().split(' is ')
    result[id] = inst
    return result
}, {})

function followInstruction(id) {
    const atMatch = instructions[id].match(/at (\d+),(\d+)/)
    if (atMatch) {
        // console.log(id, Number(atMatch[1]), Number(atMatch[2]))
        return [Number(atMatch[1]), Number(atMatch[2])]
    }

    const fromMatch = instructions[id].match(/(.+) from (.+)/)
    if (fromMatch) {
        const [deltaX, deltaY] = fromMatch[1].split(',').map(x => Number(x))
        const [x, y] = followInstruction(fromMatch[2])
        // console.log(id, x + deltaX, y + deltaY)
        return [x + deltaX, y + deltaY]
    }

    const betweenMatch = instructions[id].match(/between (.+) and (.+)/)
    if (betweenMatch) {
        const [x1, y1] = followInstruction(betweenMatch[1])
        const [x2, y2] = followInstruction(betweenMatch[2])
        // console.log(id, x1 + (x2 - x1) / 2, y1 + (y2 - y1) / 2)
        return [x1 + (x2 - x1) / 2, y1 + (y2 - y1) / 2]
    }

    throw new Error('Unimpelmented case')
}

const result = followInstruction('SHOVEL').join(',')
// const result = followInstruction('X').join(',')

console.log('result', result)
const expected = testData ? '10185,13797' : '17517,15487'
console.assert(result === expected)
