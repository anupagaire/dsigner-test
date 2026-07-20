import { useState } from 'react';
import { CoordinatePicker, DsignerWidget } from 'dsigner-library';

export default function CoordinateApp() {
  const [coords, setCoords] = useState('400,100,600,200');
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div>
      <button onClick={() => setShowPicker(true)}>
        📐 Pick Coordinates
      </button>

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

      <p>Selected coordinates: {coords}</p>

      {/* Full widget bhi same tarikale use garna sakincha */}
      <DsignerWidget
        defaultSigner="dsigner"
        defaultInputType={1}
        defaultPdfInput="/Users/anupagaire/Documents/abc.pdf"
        defaultCoordinates={coords}
        onSigned={(result) => console.log('Signed!', result)}
      />
    </div>
  );
}