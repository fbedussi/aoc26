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

const corner = Object.entries(lights).filter(([_, connections]) => connections.length === 2)[2][0]

const [sideX, distancesX] = getSideAndDistances(corner, lights[corner][0])
const [sideY, distancesY] = getSideAndDistances(corner, lights[corner][1])

function getSideAndDistances(curr, next) {
    const side = [curr]
    const visited = {
        [curr]: true
    }
    while (next) {
        side.push(next)
        visited[next] = true
        next = lights[next].find(candidate => !visited[candidate] && lights[candidate].length == 3)
    }
    const endCorner = lights[side.at(-1)].find(candidate => !visited[candidate] && lights[candidate].length == 2)
    side.push(endCorner)

    const distances = side.reduce((res, id) => {
        res[id] = 1
        return res
    }, {})

    return [side, distances]
}

function calculateDistance(side, distances) {
    const queue = side

    while (queue.length) {
        const currentNode = queue.shift()
        lights[currentNode]
            .filter(id => distances[id] === undefined)
            .forEach(id => {
                distances[id] = distances[currentNode] + 1
                queue.push(id)
            })
    }
}

calculateDistance(sideX, distancesX)
calculateDistance(sideY, distancesY)

const coord1 = [distancesY['1'], distancesX['1']]
const newCoord1 = testData ? [11, 20] : [47, 30]
const delta = [newCoord1[0] - coord1[0], newCoord1[1] - coord1[1]]
const request = testData ? '7' : '2026'
const newCoordRequest = [distancesY[request] + delta[0], distancesX[request] + delta[1]]
const result = newCoordRequest.join(',')
console.log('result', result)
const expected = testData ? '12,22' : '1480'
console.assert(result === expected)


// no
// 54,21
// 56,37
// 38,23