import fs from 'node:fs'
import test from 'node:test'
import assert from 'node:assert'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const buttons = inputTxt.substring(1, inputTxt.length - 1).split('] [')

const values = new Set()

tryButtons(0, 0)

function tryButtons(value, btnCounter) {
    values.add(value)

    if (btnCounter === 3) {
        return
    }

    buttons.forEach((_, i) => tryButtons(applyButton(value, buttons[i]), btnCounter + 1))
}

function applyButton(value, btn) {
    if (btn === 'bksp') {
        const str = value.toString()
        return Number(str.substring(0, str.length - 1))
    }
    if (btn === 'oct') {
        return Number(value.toString(8))
    }
    if (btn.substring(0, 1) === '*') {
        return value * Number(btn.substring(1))
    }
    if (btn.substring(0, 1) === '/') {
        return Math.floor(value / Number(btn.substring(1)))
    }
    const m = btn.match(/(\d+)->(\d+)/)
    if (m) {
        return Number(value.toString().replaceAll(m[1], m[2]))
    }
    if (btn.match(/\d+/)) {
        return value === 0 ? Number(btn) : Number(`${value}${btn}`)
    }
}

test('applyButton', () => {
    assert.strictEqual(applyButton(0, '3'), 3)
    assert.strictEqual(applyButton(3, '3'), 33)
    assert.strictEqual(applyButton(0, '*11'), 0)
    assert.strictEqual(applyButton(123, '*11'), 1353)
    assert.strictEqual(applyButton(123, '*11'), 1353)
    assert.strictEqual(applyButton(118, '/7'), 16)
    assert.strictEqual(applyButton(16, '/7'), 2)
    assert.strictEqual(applyButton(101, '1->8'), 808)
    assert.strictEqual(applyButton(8, '0->8'), 8)
    assert.strictEqual(applyButton(123, 'oct'), 173)
    assert.strictEqual(applyButton(173, 'oct'), 255)
    assert.strictEqual(applyButton(26, 'bksp'), 2)
    assert.strictEqual(applyButton(2, 'bksp'), 0)
})


const result = [...values].reduce((tot, n) => tot + n)

console.log('result', result)
const expected = testData ? 4268 : 18997
console.assert(result === expected) 