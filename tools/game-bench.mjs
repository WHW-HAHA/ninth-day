// node tools/play.mjs tools/game-bench.mjs — whole-frame cost at a hot gate, 1920x1080, one page at a time. Needs the GPU to itself.
export default async ({ open }) => {
  const t = process.env.T ?? 245, slot = process.env.SLOT ?? 6, seed = process.env.SEED ?? 12;
  for (const tier of (process.env.TIERS ?? 'high,mid,low').split(',')) {
    const p = await open(`seed=${seed}&tier=${tier}&bots=1&t=${t}&slot=${slot}`); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => { __bench(60); const whole = [__bench(120), __bench(120), __bench(120)].map(v => +v.toFixed(2)); return { whole, detail: __benchDetail(120), mem: performance.memory && Math.round(performance.memory.usedJSHeapSize / 1e6) }; });
    // what a player really gets: intervals between displayed frames for five seconds
    const pace = await p.evaluate(() => new Promise(ok => { const d = []; let last = 0; requestAnimationFrame(function f(n) { if (last) d.push(n - last); last = n; d.length < 300 ? requestAnimationFrame(f) : ok(d.sort((a, b) => a - b)); }); }));
    console.log(tier, 'load', p.loadMs, JSON.stringify(r)); console.log('   shown frames: median', pace[150].toFixed(1), 'p99', pace[297].toFixed(1), 'worst', pace[299].toFixed(1)); await p.close();
  }
};
