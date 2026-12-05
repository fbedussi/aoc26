import fs from 'node:fs'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const buttons = inputTxt.substring(1, inputTxt.length - 1).split('] [')

const values = new Set()

tryButtons(0)

function tryButtons(value) {
    if (values.has(value)) return

    values.add(value)

    buttons.forEach((_, i) => tryButtons(applyButton(value, buttons[i])))
}

function applyButton(value, btn) {
    let newValue = value
    if (btn === 'bksp') {
        const str = value.toString()
        newValue = Number(str.substring(0, str.length - 1))
    } else if (btn === 'oct') {
        newValue = Number(value.toString(8))
    } else if (btn.substring(0, 1) === '*') {
        newValue = value * Number(btn.substring(1))
    } else if (btn.substring(0, 1) === '/') {
        newValue = Math.floor(value / Number(btn.substring(1)))
    } else if (btn.match(/(\d+)->(\d+)/)) {
        const m = btn.match(/(\d+)->(\d+)/)
        newValue = Number(value.toString().replaceAll(m[1], m[2]))
    } else if (btn.match(/\d+/)) {
        newValue = value === 0 ? Number(btn) : Number(`${value}${btn}`)
    }

    return newValue.toString().length > 4 ? value : newValue
}

const result = [...values].reduce((tot, n) => tot + n)

console.log('result', result)
const expected = testData ? 35332647 : 41593922
console.assert(result === expected) 