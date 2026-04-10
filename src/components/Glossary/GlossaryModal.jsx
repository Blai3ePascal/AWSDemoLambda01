import Modal from '../Common/Modal';

export default function GlossaryModal({ term, definition, onClose }) {
  if (!term) return null;
  return (
    <Modal title={`Glosario: ${term}`} onClose={onClose}>
      <p style={{ color: 'var(--text-soft)' }}>{definition || 'Termino no encontrado en el glosario.'}</p>
      <p className="info-box remember">Consejo: relaciona este termino con un caso real de producto para fijarlo mejor.</p>
    </Modal>
  );
}
