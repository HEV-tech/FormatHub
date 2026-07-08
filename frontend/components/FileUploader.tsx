'use client';

export function FileUploader() {
  return (
    <div className="border-2 border-dashed border-primary rounded-lg p-8 text-center cursor-pointer hover:border-secondary transition">
      <p className="text-lg font-semibold">Drag and drop files here or click to select</p>
      <input type="file" className="hidden" multiple accept="*" />
    </div>
  );
}
