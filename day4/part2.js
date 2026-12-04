import fs from 'node:fs'

const test = true

const inputTxt = fs.readFileSync(test ? './input-test2.txt' : './input.txt', 'utf-8')
// const code = inputTxt
//     .split(/\r?\n/)
//     .flatMap(line => line.split(''))
const code = 'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r'.split('')

const colors = ['r', 'o', 'y', 'g', 'b', 'v']

let queue = [code.slice(0, 1)]

let result

while (queue.length) {
    calculateCommand()
}

function calculateCommand() {
    const command = queue.shift()
    if (command.at(-1) === '?') {
        for (const color of colors) {
            const newCommand = command.slice(0, -1).concat(color)
            queue.push(newCommand)
        }
        return
    }

    if (isRightCommand(code, command)) {
        result = command.length
        queue = []
        return
    }

    if (command.length < code.length) {
        queue.push(command.concat(code[command.length]))
    }
}

function isRightCommand(code, command) {
    const occurencies = Math.ceil(code.length / command.length)
    let generatedCode = []
    for (let i = 0; i < occurencies; i++) {
        generatedCode = generatedCode.concat(command)
    }
    generatedCode = generatedCode.slice(0, code.length)

    return code.every((color, i) => color === '?' || color === generatedCode[i])
}

console.log('result', result)
const expected = test ? 16 : 7964
console.assert(result === expected) 