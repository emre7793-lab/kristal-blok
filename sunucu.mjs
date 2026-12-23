// Telefon sunucusu: kapanırsa 3 sn sonra yeniden açar. Durdurmak için pencereyi kapat / Ctrl+C.
import { spawn } from 'node:child_process';
import dgram from 'node:dgram';
const PORT = 8081, wait = (ms) => new Promise((r) => setTimeout(r, ms));
// İnternete çıkan ağ kartının adresi (paket gönderilmez, yalnız yol sorulur)
const ip = () => new Promise((ok) => { const s = dgram.createSocket('udp4'); s.on('error', () => ok(null)); s.connect(53, '192.168.1.1', () => { ok(s.address().address); s.close(); }); });
const alive = async () => { try { return (await (await fetch(`http://127.0.0.1:${PORT}/status`, { signal: AbortSignal.timeout(2000) })).text()).includes('running'); } catch { return false; } };
if (await alive()) { console.log('Sunucu zaten açık.'); process.exit(0); }
await import('./oyunu-al.mjs');
for (;;) {
  const host = await ip(); console.log(new Date().toLocaleTimeString('tr'), 'adres: exp://' + host + ':' + PORT);
  const p = spawn(process.execPath, ['node_modules/expo/bin/cli', 'start', '--lan', '--port', String(PORT)], { stdio: 'inherit', cwd: import.meta.dirname, env: { ...process.env, EXPO_NO_TELEMETRY: '1', ...(host ? { REACT_NATIVE_PACKAGER_HOSTNAME: host } : {}) } });
  await new Promise((r) => p.on('exit', r)); console.log('Sunucu kapandı, yeniden açılıyor...'); await wait(3000);
}
