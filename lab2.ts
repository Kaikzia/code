// lab2_results.ts - Shortened version

type Grow = (c: number) => number;
const times2: Grow = (c) => 2 * c;
const times15: Grow = (c) => Math.ceil(1.5 * c);
const plus1000: Grow = (c) => c + 1000;

class DynamicArray {
  data: number[] = new Array(1);
  size = 0;
  copies = 0;
  constructor(private grow: Grow) {}

  push(x: number): void {
    if (this.size === this.data.length) {
      const next = new Array(this.grow(this.data.length));
      for (let i = 0; i < this.size; i++) {
        next[i] = this.data[i];
        this.copies++;
      }
      this.data = next;
    }
    this.data[this.size++] = x;
  }
}

const sumRecursive = (a: number[], i = 0): number =>
  i === a.length ? 0 : a[i] + sumRecursive(a, i + 1);

const countCommonIncludes = (a: number[], b: number[]): number =>
  a.filter((x) => b.includes(x)).length;

const countCommonSet = (a: number[], b: number[]): number => {
  const s = new Set(b);
  let c = 0;
  for (const x of a) if (s.has(x)) c++;
  return c;
};

function runLab2Report() {
  console.log("=== TASK 1: STACK LIMIT ===");
  for (const n of [1e3, 1e4, 1e5, 1e6]) {
    try {
      sumRecursive(new Array(n).fill(1));
      console.log(`n = ${n} | OK`);
    } catch {
      console.log(`n = ${n} | RangeError`);
    }
  }

  console.log("\n=== TASK 2: 1,000,000 PUSHES ===");
  for (const [name, fn] of [["times2", times2], ["times1.5", times15], ["plus1000", plus1000]] as const) {
    const d = new DynamicArray(fn);
    for (let i = 0; i < 1e6; i++) d.push(i);
    console.log(`${name.padEnd(8)} | Copies: ${d.copies.toLocaleString()} | Per push: ${(d.copies / 1e6).toFixed(4)} | O(1) amortized?: ${name === "plus1000" ? "No" : "Yes"}`);
  }

  console.log("\n=== TASK 4: COUNT COMMON (n = 100,000) ===");
  const a = Array.from({ length: 1e5 }, (_, i) => i);
  for (const m of [10, 1e4]) {
    const b = Array.from({ length: m }, (_, i) => i * 2);
    const t0 = performance.now();
    countCommonIncludes(a, b);
    const tInc = performance.now() - t0;

    const t1 = performance.now();
    countCommonSet(a, b);
    const tSet = performance.now() - t1;

    console.log(`m = ${String(m).padEnd(5)} | includes(): ${tInc.toFixed(2)} ms | Set: ${tSet.toFixed(2)} ms | Faster: ${tInc < tSet ? "includes()" : "Set"}`);
  }
}

runLab2Report();