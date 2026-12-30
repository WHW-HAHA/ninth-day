// C-236：跑 horde.py。临时文件、Blender 的用户目录、显卡缓存都指到 E 盘。用法：node tools/heavy.mjs node src/portal/make/horde/run.mjs <模式> <输出> <宽> <采样> [别的…]
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../../..'), TMP = path.join(ROOT, '.tmp/c239');
for (const d of ['tmp', 'user']) fs.mkdirSync(path.join(TMP, d), { recursive: true });
const env = { ...process.env, TEMP: path.join(TMP, 'tmp'), TMP: path.join(TMP, 'tmp'), BLENDER_USER_RESOURCES: path.join(TMP, 'user'), OPTIX_CACHE_PATH: path.join(ROOT, '.tmp/blender/optix'), PYTHONDONTWRITEBYTECODE: '1' };
const r = spawnSync(process.env.BLENDER ?? 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe', ['-b', '--factory-startup', '-P', path.join(HERE, 'horde.py'), '--', ...process.argv.slice(2)], { env, encoding: 'utf8', timeout: 285000, maxBuffer: 1 << 26 });
const text = (r.stdout ?? '') + (r.stderr ?? ''); fs.writeFileSync(path.join(TMP, 'last.log'), text);
console.log(text.split('\n').filter(l => /TRIS|MEAS|Error|error|Traceback|File "|已经有|没有找到|Saved|Time:/.test(l)).slice(-25).join('\n'));
process.exit(r.status ?? 1);
