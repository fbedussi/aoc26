import fs from 'node:fs'

const testData = false

const inputTxt = fs.readFileSync(testData ? './input-test.txt' : './input.txt', 'utf-8')
const lines = inputTxt.split(/\r?\n/).filter(line => !!line)

// Exact rationals over BigInt
function gcd(a, b) { while (b) { [a, b] = [b, a % b] } return a || 1n }
function f0() { return new Frac(0n) }
function f1() { return new Frac(1n) }
function f2() { return new Frac(2n) }
function fNeg1() { return new Frac(-1n) }
function fx(s) { return new Frac(BigInt(s)) }
class Frac {
    constructor(n, d = 1n) {
        if (d === 0n) throw new Error('zero denominator')
        if (d < 0n) { n = -n; d = -d }
        const g = gcd(n < 0n ? -n : n, d)
        this.n = n / g
        this.d = d / g
    }
    add(o) { return new Frac(this.n * o.d + o.n * this.d, this.d * o.d) }
    sub(o) { return new Frac(this.n * o.d - o.n * this.d, this.d * o.d) }
    mul(o) { return new Frac(this.n * o.n, this.d * o.d) }
    isZero() { return this.n === 0n }
}

// Each instruction is a linear equation in the locations' coordinates.
//   N is at a,b            ->  N = a            (x)   N = b            (y)
//   N is dx,dy from B      ->  N - B = dx       (x)   N - B = dy       (y)
//   N is between A and B   ->  2N - A - B = 0
// x and y share the same coefficient matrix, so build rows once and
// carry both right-hand sides through elimination together.
const rows = lines.map(line => {
    const [id, inst] = line.trim().split(' is ')
    const coeffs = new Map()
    const set = (name, f) => coeffs.set(name, (coeffs.get(name) || f0()).add(f))
    let m
    if ((m = inst.match(/at (-?\d+),(-?\d+)/))) {
        return { coeffs: new Map([[id, f1()]]), rhsX: fx(m[1]), rhsY: fx(m[2]) }
    }
    if ((m = inst.match(/([+-]?\d+),([+-]?\d+) from ([A-Z]+)/))) {
        set(id, f1())
        set(m[3], fNeg1())
        return { coeffs, rhsX: fx(m[1]), rhsY: fx(m[2]) }
    }
    if ((m = inst.match(/between ([A-Z]+) and ([A-Z]+)/))) {
        set(id, f2())
        set(m[1], fNeg1())
        set(m[2], fNeg1())
        return { coeffs, rhsX: f0(), rhsY: f0() }
    }
    throw new Error('Unimplemented case: ' + line)
})

// Incremental Gauss-Jordan elimination over sparse rows.
// pivots: variable -> normalized row (coefficient of the pivot variable is 1).
function solve(rhsKey) {
    const pivots = new Map()
    for (const row0 of rows) {
        const row = { coeffs: new Map(row0.coeffs), rhs: row0[rhsKey] }
        // reduce against existing pivots until no pivot variable remains
        let progress = true
        while (progress) {
            progress = false
            for (const [v, c] of [...row.coeffs]) {
                if (c.isZero()) { row.coeffs.delete(v); continue }
                const p = pivots.get(v)
                if (p) {
                    for (const [v2, c2] of p.coeffs) {
                        const r = (row.coeffs.get(v2) || f0()).sub(c.mul(c2))
                        if (r.isZero()) row.coeffs.delete(v2); else row.coeffs.set(v2, r)
                    }
                    row.rhs = row.rhs.sub(c.mul(p.rhs))
                    progress = true
                }
            }
        }
        if (row.coeffs.size === 0) {
            if (!row.rhs.isZero()) throw new Error('Inconsistent system at: ' + JSON.stringify(row))
            continue
        }
        const pivotVar = row.coeffs.keys().next().value
        const pc = row.coeffs.get(pivotVar)
        const norm = new Map()
        for (const [v, c] of row.coeffs) norm.set(v, c.mul(new Frac(pc.d, pc.n)))
        const nrhs = row.rhs.mul(new Frac(pc.d, pc.n))
        // eliminate the pivot variable from all existing pivot rows
        for (const [, p] of [...pivots]) {
            const f = p.coeffs.get(pivotVar)
            if (!f || f.isZero()) continue
            for (const [v3, c3] of norm) {
                const r = (p.coeffs.get(v3) || f0()).sub(f.mul(c3))
                if (r.isZero()) p.coeffs.delete(v3); else p.coeffs.set(v3, r)
            }
            p.rhs = p.rhs.sub(f.mul(nrhs))
            p.coeffs.delete(pivotVar)
        }
        pivots.set(pivotVar, { coeffs: norm, rhs: nrhs })
    }
    return pivots
}

function value(pivots, name) {
    const row = pivots.get(name)
    if (!row || row.coeffs.size !== 1) return null // underdetermined
    return row.rhs
}

const px = solve('rhsX')
const py = solve('rhsY')

const x = value(px, 'X')
const y = value(py, 'X')
const shovelX = value(px, 'SHOVEL')
const shovelY = value(py, 'SHOVEL')
console.log('SHOVEL', shovelX && shovelY ? `${shovelX.n},${shovelY.n}` : 'underdetermined')
console.log('X', x && y ? `${x.n},${y.n}` : 'underdetermined')
