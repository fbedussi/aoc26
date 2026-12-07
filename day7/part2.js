import fs from 'node:fs'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const lines = inputTxt.split(/\r?\n/).filter(line => !!line)

const instructions = lines.reduce((result, line) => {
    const [id, inst] = line.trim().split(' is ')
    result[id] = inst
    return result
}, {})

const coordinates = {}
let minX
let maxX

function followInstruction(id) {
    const atMatch = instructions[id].match(/at (\d+),(\d+)/)
    if (atMatch) {
        // console.log(id, Number(atMatch[1]), Number(atMatch[2]))
        const x = Number(atMatch[1])
        const y = Number(atMatch[2])
        if (minX === undefined || x < minX) {
            minX = x
        }
        if (maxX === undefined || x > maxX) {
            maxX = x
        }
        coordinates[y] = (coordinates[y] || []).concat(x)
        return [x, y]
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

followInstruction('SHOVEL')

const lineLength = maxX - minX
Object.values(coordinates).forEach(coordsX => {
    const xs = coordsX.sort().map(x => x - minX)
    const line = new Array(lineLength).fill(' ')
    xs.forEach(x => line[x] = 'X')
    console.log(line.join(''))
})
