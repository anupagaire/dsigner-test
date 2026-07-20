import { useState } from 'react';
import { useRef } from 'react';
// import CoordinateApp from "./components/coordinateonly.tsx";
import { DsignerWidget, CoordinatePicker } from 'dsigner-library';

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

export default function App() {
  // const [showWidget, setShowWidget] = useState(false);
  const [activeSigner, setActiveSigner] = useState(null);
    const widgetRef = useRef();

  const [showPicker, setShowPicker]     = useState(false);
  const [coordinates, setCoordinates]   = useState('');


  return (
    <div>
      {/* ── Before clicking — show button only ── */}
      {!activeSigner && (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 16 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 600 }}>Choose Signer</h2>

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


          <button onClick={() => setShowPicker(true)}
            style={{ padding: '14px 32px', borderRadius: 10, border: '2px solid #2563eb', background: '#fff', color: '#2563eb', fontSize: 16, fontWeight: 500, cursor: 'pointer', width: 260 }}>
            📐 Pick Coordinates
          </button>
           {coordinates && (
            <div style={{ marginTop: 8, padding: '10px 16px', background: '#f0fff4', borderRadius: 8, fontFamily: 'monospace', fontSize: 14, color: '#1a7a3a' }}>
              ✓ Coordinates: {coordinates}
            </div>
          )}
        </div>
      
      )}
      {activeSigner && (
        <DsignerWidget
          onSigned={(result) => {
            console.log('Signed!', result);
          }}
          defaultSigner={activeSigner}        // ← passes 'dsigner' or 'emsigner'
          defaultInputType={DEFAULT_INPUT_TYPE}
          defaultPdfInput={PDF_CONFIG[DEFAULT_INPUT_TYPE].pdfInput}
          defaultOutputPath={PDF_CONFIG[DEFAULT_INPUT_TYPE].outputPath}
          pdfConfigs={PDF_CONFIG}
          hideOutput={true}
          hideSidebar={true}
        />
        
      )}
      {showPicker && (
        <CoordinatePicker
          pdfSource="https://s28.q4cdn.com/392171258/files/doc_downloads/test.pdf"
          onSelect={(coords) => {
            setCoordinates(coords);
            setShowPicker(false);
          }}
          onClose={() => setShowPicker(false)}
        />
      )}
      <button onClick={() => widgetRef.current.signPdf()}>
        My Custom Sign Button
      </button>
      {/* <CoordinateApp/> */}
    </div>

  
  );
}