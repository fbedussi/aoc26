import fs from 'node:fs'

const test = false

const inputTxt = fs.readFileSync(test ? './input-test.txt' : './input.txt', 'utf-8')
const codes = inputTxt
    .split(/\r?\n/)
    .map(line => line.split(''))

const colors = ['r', 'o', 'y', 'g', 'b', 'v']

const result = codes
    .map(calculateCommand)
    .map(command => command.length)
    .reduce((tot, n) => tot + n)

function calculateCommand(code) {
    const commands = []
    doCalculateCommand(code, code.slice(0, 1), commands)

    commands.sort((a, b) => a.length - b.length)

    return commands[0]
}

function doCalculateCommand(code, command, commands) {
    if (command.at(-1) === '?') {
        colors.forEach(color => {
            const newCommand = command.slice(0, -1).concat(color)
            doCalculateCommand(code, newCommand, commands)
        })
        return
    }

    if (isRightCommand(code, command)) {
        commands.push(command)
        return
    }

    if (command.length < code.length) {
        doCalculateCommand(code, command.concat(code[command.length]), commands)
        return
    }

    return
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