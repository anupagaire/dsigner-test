
import { useState } from 'react';
import { createClient, getConnection } from 'dsigner-library';

const s = {
  card: { background: '#fff', borderRadius: 14, padding: 28, maxWidth: 480, margin: '40px auto', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', fontFamily: 'system-ui, sans-serif' },
  h2: { margin: '0 0 4px', fontSize: 20 },
  sub: { color: '#888', fontSize: 13, marginBottom: 20 },
  label: { fontSize: 12, fontWeight: 600, color: '#555', display: 'block', margin: '14px 0 6px' },
  input: { width: '100%', padding: '9px 10px', borderRadius: 8, border: '1px solid #ece9e2', fontSize: 13, boxSizing: 'border-box' as const, fontFamily: 'inherit' },
  signerRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 6 },
  signerBtn: (active: boolean) => ({ padding: 10, borderRadius: 8, border: active ? '2px solid #1a1a1a' : '1px solid #ece9e2', background: active ? '#1a1a1a' : '#fff', color: active ? '#fff' : '#888', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', fontWeight: active ? 600 : 400 }),
  signBtn: (loading: boolean) => ({ width: '100%', marginTop: 20, padding: 12, borderRadius: 10, border: 'none', background: loading ? '#aaa' : '#1a1a1a', color: '#fff', fontSize: 14, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }),
  result: (type: string) => ({ marginTop: 16, padding: 10, borderRadius: 8, fontSize: 12, fontFamily: 'monospace', whiteSpace: 'pre-wrap' as const, wordBreak: 'break-all' as const, background: type === 'success' ? '#f0fff4' : '#fff0f0', color: type === 'success' ? '#1a7a3a' : '#d04040', border: `1px solid ${type === 'success' ? '#b8f0cc' : '#f5c0c0'}` }),
};

export default function Apionly({ onClose }: { onClose?: () => void }) {
  const [signer, setSigner]           = useState<'dsigner' | 'emsigner'>('dsigner');
  const [pdfPath, setPdfPath]         = useState('http://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf');
  const [coordinates, setCoordinates] = useState('400,100,600,200');
  const [signPage, setSignPage]       = useState('all');
  const [location, setLocation]       = useState('Kathmandu');
  const [outputPath, setOutputPath]   = useState('');
  const [loading, setLoading]         = useState(false);
  const [result, setResult]           = useState<{ type: string; message: string } | null>(null);

  async function handleSign() {
    setLoading(true);
    setResult(null);
    try {
      const connections = await createClient();
      const ws = getConnection(connections, signer);

      let lines: string[];

      if (signer === 'emsigner') {
        lines = [
          `emsigneraction=pdfsign`,
          `tbs=${pdfPath}`,
          `outputpath=${outputPath}`,
          `signaction=3`,
          `coordinate=${coordinates}`,
          `pageno=${signPage}`,
          `location=${location}`,
          `signtype=detached`,
          `certtype=ALL`,
          `expirycheck=false`,
          `issuername=`,
          `reason=`,
        ];
      } else {
        lines = [
          `action=signPdf`,
          `input={2,"${pdfPath}"}`,
          `signPage=${signPage}`,
          `coordinates=${coordinates}`,
          `location=${location}`,
          `textStamp=0`,
          `lastPage=0`,
        ];
        if (outputPath) lines.push(`output={"${outputPath}"}`);
      }
      ws.send(lines.join('\n'));
      const res = await new Promise<any>((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('No response within 60s')), 60000);
        ws.onmessage = (e) => {
          const raw = e.data;
          if (!raw || raw.includes('connection established') || raw.toLowerCase().includes('version')) return;
          clearTimeout(timeout);
          try { resolve(JSON.parse(raw)); } catch { resolve(raw); }
        };
        ws.onerror = () => { clearTimeout(timeout); reject(new Error('Sign failed')); };
      });

      console.log('Result:', res);
      setResult({ type: 'success', message: '✓ Signed successfully!\n\n' + JSON.stringify(res, null, 2) });

    } catch (err: any) {
      setResult({ type: 'error', message: '✗ ' + err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={s.card}>
      {onClose && (
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#888', padding: 4 }}
          title="Close"
        >
          ✕
        </button>
      )}

      <h2 style={s.h2}>  API only</h2>
      <div style={s.sub}>No widget UI — direct function call. WebSocket handled internally.</div>

 
      <label style={s.label}>Signer</label>
      <div style={s.signerRow}>
        <button style={s.signerBtn(signer === 'dsigner')} onClick={() => setSigner('dsigner')}>dSigner</button>
        <button style={s.signerBtn(signer === 'emsigner')} onClick={() => setSigner('emsigner')}>eMsigner</button>
      </div>

      {/* PDF path */}
      <label style={s.label}>PDF file path (tbs)</label>
      <input style={s.input} value={pdfPath} onChange={e => setPdfPath(e.target.value)} placeholder="/Users/you/file.pdf" />

      {/* Coordinates */}
      <label style={s.label}>Coordinates</label>
      <input style={s.input} value={coordinates} onChange={e => setCoordinates(e.target.value)} placeholder="400,100,600,200" />

      {/* Sign page */}
      <label style={s.label}>Sign page</label>
      <select style={s.input} value={signPage} onChange={e => setSignPage(e.target.value)}>
        <option value="all">All pages</option>
        <option value="first">First page</option>
        <option value="last">Last page</option>
        <option value="even">Even pages</option>
        <option value="odd">Odd pages</option>
      </select>

      {/* Location */}
      <label style={s.label}>Location</label>
      <input style={s.input} value={location} onChange={e => setLocation(e.target.value)} placeholder="Kathmandu" />

      {/* Output path */}
      <label style={s.label}>Output path <span style={{ fontWeight: 400, color: '#aaa' }}>(optional)</span></label>
      <input style={s.input} value={outputPath} onChange={e => setOutputPath(e.target.value)} placeholder="/Users/you/signed.pdf" />

      {/* Sign button */}
      <button style={s.signBtn(loading)} onClick={handleSign} disabled={loading}>
        {loading ? 'Signing...' : 'Sign PDF'}
      </button>

      {/* Result */}
      {result && <div style={s.result(result.type)}>{result.message}</div>}
    </div>
  );
}
