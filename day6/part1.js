import fs from 'node:fs'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const lines = inputTxt.split(/\r?\n/).filter(line => !!line)

const lights = {}

lines.forEach(line => {
    const [id, connectionsStr] = line.trim().split('-')
    const connections = connectionsStr.split(',')
    lights[id] = [...new Set((lights[id] || []).concat(connections))]
    connections.forEach(connectionId => {
        lights[connectionId] = [...new Set((lights[connectionId] || []).concat(id))]
    })
})

const borders = Object.entries(lights).filter(([_, connections]) => connections.length <= 3).map(([id]) => id)

const distances = borders.reduce((res, id) => {
    res[id] = 0
    return res
}, {})

const queue = borders

while (queue.length) {
    const currentNode = queue.shift()
    lights[currentNode]
        .filter(id => distances[id] === undefined)
        .forEach(id => {
            distances[id] = distances[currentNode] + 1
            queue.push(id)
        })
}

const result = Object.entries(distances).sort((a, b) => b[1] - a[1])[0][0]

console.log('result', result)
const expected = testData ? '6' : '1480'
console.assert(result === expected)
