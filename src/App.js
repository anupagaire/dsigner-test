import { useState, useRef } from 'react';
import { DsignerWidget, CoordinatePicker, PdfViewer } from 'dsigner-library';
import Apionly from "./components/Apionly.tsx";
import NepaliSign from './components/NepaliSign';

const PDF_CONFIG = {
  0: {
   
     pdfInput: 'JVBERi0xLjcKJcK1wrYKCjEgMCBvYmoKPDwvVHlwZS9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCgoyIDAgb2JqCjw8L1R5cGUvUGFnZXMvQ291bnQgMS9LaWRzWzQgMCBSXT4+CmVuZG9iagoKMyAwIG9iago8PC9Gb250PDwvaGVsdiA1IDAgUj4+Pj4KZW5kb2JqCgo0IDAgb2JqCjw8L1R5cGUvUGFnZS9NZWRpYUJveFswIDAgNTk1IDg0Ml0vUm90YXRlIDAvUmVzb3VyY2VzIDMgMCBSL1BhcmVudCAyIDAgUi9Db250ZW50c1s2IDAgUl0+PgplbmRvYmoKCjUgMCBvYmoKPDwvVHlwZS9Gb250L1N1YnR5cGUvVHlwZTEvQmFzZUZvbnQvSGVsdmV0aWNhL0VuY29kaW5nL1dpbkFuc2lFbmNvZGluZz4+CmVuZG9iagoKNiAwIG9iago8PC9MZW5ndGggOTUvRmlsdGVyL0ZsYXRlRGVjb2RlPj4Kc3RyZWFtCnjaFYoxCoAwDAD3vCI/MC1poiAOgoubkE2crMFBBxffb+SWgzt4YDRISEFCzahKaDc053G9mBKa49pzK0X2wDMVFdcczplEwlxqWI2j/kW7eIiZZdhshslggQ+qehejCmVuZHN0cmVhbQplbmRvYmoKCnhyZWYKMCA3CjAwMDAwMDAwMDAgMDAwMDEgZiAKMDAwMDAwMDAxNiAwMDAwMCBuIAowMDAwMDAwMDYyIDAwMDAwIG4gCjAwMDAwMDAxMTQgMDAwMDAgbiAKMDAwMDAwMDE1NSAwMDAwMCBuIAowMDAwMDAwMjYyIDAwMDAwIG4gCjAwMDAwMDAzNTEgMDAwMDAgbiAKCnRyYWlsZXIKPDwvU2l6ZSA3L1Jvb3QgMSAwIFIvSURbPEMzODlDMkI2QzI5MjQyNjRDMzgwQzNBOUMzQjgwNkMzPjxCRkQ2MzAyNkM1RTc4OTI3NjYwMzMyOTZDNjg3NUE3OD5dPj4Kc3RhcnR4cmVmCjUxNAolJUVPRgo=',
    outputPath: '/Users/anupagaire/Documents/check.pdf',
  },
  1: {
    pdfInput: '/Users/anupagaire/Documents/abc.pdf',
    outputPath: '/Users/anupagaire/Documents/abc-signed.pdf',
  },
  2: {
    pdfInput: 'http://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf',
    outputPath: '/Users/anupagaire/Documents/abc.pdf',
  },
};

const DEFAULT_INPUT_TYPE = 0;
const TEST_PDF_URL = 'https://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf';
 
export default function App() {
  const [activeSigner, setActiveSigner] = useState(null);
  const widgetRef = useRef();
  const [showApiOnly, setShowApiOnly] = useState(false);
 
  const [showPdfPopup, setShowPdfPopup]   = useState(false); // popup mode
  const [showPdfInline, setShowPdfInline] = useState(false); // inline mode, fixed corner
 
  const [showPicker, setShowPicker]   = useState(false);
  const [coordinates, setCoordinates] = useState('');
 
  const noOverlayShown = !activeSigner && !showPdfPopup;
 
  return (
    <div>
      {noOverlayShown && (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 16 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 600 }}>Choose Action</h2>
 
          <button
            onClick={() => setActiveSigner('dsigner')}
            style={{ padding: '14px 32px', borderRadius: 10, border: 'none', background: '#1a1a1a', color: '#fff', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📄 Sign using dSigner
          </button>
 
          <button
            onClick={() => setActiveSigner('emsigner')}
            style={{ padding: '14px 32px', borderRadius: 10, border: '2px solid #1a1a1a', background: '#fff', color: '#1a1a1a', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📄 Sign using eMsigner
          </button>
 
          <button
            onClick={() => setShowPicker(true)}
            style={{ padding: '14px 32px', borderRadius: 10, border: '2px solid #2563eb', background: '#fff', color: '#2563eb', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📐 Pick Coordinates
          </button>
 
          <button
            onClick={() => setShowApiOnly(true)}
            style={{ padding: '14px 32px', borderRadius: 10, border: '2px solid #059669', background: '#fff', color: '#059669', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            ⚙️ API Only
          </button>
 
          {/* 👇 Option A — Popup mode */}
          <button
            onClick={() => setShowPdfPopup(true)}
            style={{ padding: '14px 32px', borderRadius: 10, border: '2px solid #7c3aed', background: '#fff', color: '#7c3aed', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📖 View PDF (Popup)
          </button>
 
          {/* 👇 Option B — Inline mode, fixed corner. This one toggles on/off
              and stays visible alongside the rest of the page, since it's
              not a full-screen modal. */}
          <button
            onClick={() => setShowPdfInline(v => !v)}
            style={{ padding: '14px 12px', borderRadius: 10, border: '2px solid #f97316', background: showPdfInline ? '#f97316' : '#fff', color: showPdfInline ? '#fff' : '#f97316', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📌 {showPdfInline ? 'Hide' : 'Show'} PDF (Inline corner)
          </button>
 
          {coordinates && (
            <div style={{ marginTop: 8, padding: '10px 16px', background: '#f0fff4', borderRadius: 8, fontFamily: 'monospace', fontSize: 14, color: '#1a7a3a' }}>
              ✓ Coordinates: {coordinates}
            </div>
          )}
        </div>
      )}
 
      {/* ── Option A: PDF Viewer — POPUP mode (default, full-screen modal + X close) ── */}
      {showPdfPopup && (
        <PdfViewer
          // no `inline` prop → popup mode automatically
          pdfSource={TEST_PDF_URL}
          onCoordinateSelect={(coords) => setCoordinates(coords)}
          enableSigning={true}
          signer="dsigner"
          inputType={2}
          outputPath="/Users/anupagaire/Documents/check.pdf"
          location="Kathmandu"
          onClose={() => setShowPdfPopup(false)}
          onSigned={(result) => {
            console.log('Signed!', result);
          }}
        />
      )}
<button onClick={() => setActiveSigner('nepali')}>
  🇳🇵 Nepali Stamp Sign
</button>

{activeSigner === 'nepali' && <NepaliSign />}
      {/* ── Option B: PDF Viewer — INLINE mode, fixed corner widget ──
          This div is where the developer controls position/size themselves.
          It stays visible on top of the rest of the page, not a full modal. */}
      {showPdfInline && (
        <div style={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          width: 420,
          height: 560,
          zIndex: 500,
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
        }}>
          <PdfViewer
            inline
            pdfSource={TEST_PDF_URL}
            onCoordinateSelect={(coords) => setCoordinates(coords)}
            enableSigning={true}
            signer="dsigner"
            inputType={2}
            outputPath="/Users/anupagaire/Documents/check.pdf"
            location="Kathmandu"
            onSigned={(result) => {
              console.log('Signed!', result);
            }}
          />
        </div>
      )}
 
      {/* ── Widget View ── */}
     {activeSigner === 'nepali' ? (
  <NepaliSign />
) : activeSigner ? (
  <DsignerWidget
    defaultSigner={activeSigner}
    onSigned={(result) => {
      console.log('Signed!', result);
      setActiveSigner(null);
    }}
  />
) : null}
 
      {/* ── Coordinate Picker Modal ── */}
      {showPicker && (
        <CoordinatePicker
          pdfSource={TEST_PDF_URL}
          onSelect={(coords) => {
            setCoordinates(coords);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
 
      {/* ── API Only Modal ── */}
      {showApiOnly && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowApiOnly(false)}
              style={{
                position: 'absolute', top: -12, right: -12,
                background: '#fff', border: 'none', borderRadius: '50%',
                width: 32, height: 32, cursor: 'pointer', fontWeight: 'bold',
                boxShadow: '0 2px 5px rgba(0,0,0,0.2)', color: '#333'
              }}
            >
              ✕
            </button>
            <Apionly onClose={() => setShowApiOnly(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
