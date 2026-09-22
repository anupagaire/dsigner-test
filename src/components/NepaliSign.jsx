import { useState } from 'react';
import { generateNepaliStamp, createClient, getConnection, signPdf, CoordinatePicker } from 'dsigner-library';

export default function NepaliSign() {
  const [name, setName]             = useState('हरि बहादुर');
  const [pad, setPad]               = useState('सचिव');
  const [loading, setLoading]       = useState(false);
  const [result, setResult]         = useState(null);
  const [coords, setCoords]         = useState('400,100,600,200');
  const [showPicker, setShowPicker] = useState(false);

  async function handleSign() {
    setLoading(true);
    setResult(null);
    try {
      const stampBase64 = generateNepaliStamp({ name, pad });
      const connections = await createClient();
      const ws = getConnection(connections, 'dsigner');

      const res = await signPdf(ws, {
        input:       '{2,"https://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf"}',
        textStamp:   1,
        stamp:       `{0,"${stampBase64}"}`,
        coordinates: coords,   // ← uses picked coordinates!
        outputPath:  '/Users/anupagaire/Documents/nepali-signed.pdf',
      });

      setResult({ type: 'success', message: '✓ Signed with Nepali stamp!' });
    } catch (err) {
      setResult({ type: 'error', message: '✗ ' + err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 480, margin: '0 auto', fontFamily: 'system-ui' }}>
      <h2>Nepali Digital Signature</h2>

      <label style={{ display: 'block', marginBottom: 6, fontSize: 13 }}>Name (नाम)</label>
      <input value={name} onChange={e => setName(e.target.value)}
        style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, marginBottom: 12, boxSizing: 'border-box' }} />

      <label style={{ display: 'block', marginBottom: 6, fontSize: 13 }}>Pad (पद)</label>
      <input value={pad} onChange={e => setPad(e.target.value)}
        style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, marginBottom: 16, boxSizing: 'border-box' }} />

      {/* ── Coordinate picker ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: 6, fontSize: 13 }}>Coordinates</label>
          <input value={coords} onChange={e => setCoords(e.target.value)}
            style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', fontSize: 13, fontFamily: 'monospace', boxSizing: 'border-box' }} />
        </div>
        <button onClick={() => setShowPicker(true)}
          style={{ marginTop: 20, padding: '8px 14px', borderRadius: 8, border: '1.5px solid #2563eb', background: '#fff', color: '#2563eb', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
          📐 Pick
        </button>
      </div>

      <button onClick={handleSign} disabled={loading}
        style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: loading ? '#888' : '#1a1a1a', color: '#fff', fontSize: 14, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer' }}>
        {loading ? 'Signing...' : '✍️ Sign with Nepali Stamp'}
      </button>

      {result && (
        <div style={{ marginTop: 12, padding: 10, borderRadius: 8, fontSize: 13,
          background: result.type === 'success' ? '#f0fff4' : '#fff0f0',
          color: result.type === 'success' ? '#1a7a3a' : '#d04040' }}>
          {result.message}
        </div>
      )}

      {/* ── CoordinatePicker popup ── */}
      {showPicker && (
        <CoordinatePicker
          pdfSource="https://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf"
          onSelect={(selectedCoords) => {
            setCoords(selectedCoords);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
    </div>
  );
}