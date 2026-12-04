import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test2.txt' : './input.txt', 'utf-8')
const code = inputTxt
    .split(/\r?\n/)
    .flatMap(line => line.split(''))

let result
let command = [code[0]]

while (!result) {
    calculateCommand()
}

function calculateCommand() {
    if (isRightCommand()) {
        result = command.length
        return
    }

    if (command.length < code.length) {
        command = command.concat(code[command.length])
    }
}

function isRightCommand() {
    return code.every((_, i) => {
        const codeI = i
        const commandI = i % command.length
        const result = code[codeI] === '?' ||
            (command[commandI] === '?' && checkCommandJolly(codeI, commandI)) ||
            code[codeI] === command[commandI]

        return result
    })
}

function checkCommandJolly(codeI, commandI) {
    const colors = []
    let index = commandI
    while (index < codeI) {
        colors.push(code[index] ?? '?')
        index += command.length
    }

    const result = [...new Set(colors)].filter(color => color !== '?').length <= 1

    return result
}

console.log('result', result)
const expected = test ? 16 : 1579
console.assert(result === expected) 