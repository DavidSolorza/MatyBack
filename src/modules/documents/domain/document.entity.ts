export const DOCUMENT_CATEGORIES = ['FORMULA', 'ORDEN', 'EXAMEN', 'OTRO'] as const;
export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];

export interface MedicalDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  doctorName: string;
  issueDate: string;
  filePath: string;
  mimeType: 'image/png';
  uploadedByRole: 'CUIDADORA';
  createdAt: Date;
}

const PNG_MAGIC_BYTES = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

export function isValidPngBuffer(buffer: Buffer): boolean {
  if (buffer.length < PNG_MAGIC_BYTES.length) {
    return false;
  }
  return PNG_MAGIC_BYTES.every((byte, idx) => buffer[idx] === byte);
}
