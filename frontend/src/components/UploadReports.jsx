export default function UploadReports({ label, files, onChange }) {
  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files).map((file) => file.name);
    onChange([...files, ...droppedFiles]);
  };

  const handleInput = (e) => {
    const selectedFiles = Array.from(e.target.files).map((file) => file.name);
    onChange([...files, ...selectedFiles]);
  };

  return (
    <div>
      <div className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-2">{label}</div>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="rounded-3xl border border-dashed border-gray-300 bg-white/90 p-4 text-center text-sm text-gray-600 dark:border-[#1f3a3a] dark:bg-[#0f1818] dark:text-gray-300">
        <p className="mb-2">Drag and drop files here, or browse to upload.</p>
        <label className="inline-flex cursor-pointer rounded-full bg-mint-50 px-4 py-2 text-sm font-semibold text-mint-700 hover:bg-mint-100 dark:bg-[#10201f] dark:text-mint-200">
          Select files
          <input type="file" multiple className="sr-only" onChange={handleInput} />
        </label>
      </div>
      <div className="mt-3 grid gap-3">
        {files?.map((file) => (
          <div key={file} className="rounded-3xl border border-gray-200/80 bg-mint-50 p-3 text-sm dark:border-[#1f3a3a] dark:bg-[#122427]">
            <div className="font-medium text-gray-800 dark:text-gray-100">{file}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Preview unavailable in mock mode</div>
          </div>
        ))}
      </div>
    </div>
  );
}
