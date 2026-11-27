'use client';

export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="btn-print" aria-label="Print policy or save as PDF">
      🖨️ Print / Save as PDF
    </button>
  );
}
