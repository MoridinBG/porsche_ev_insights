declare global {
  interface Window {
    showSaveFilePicker?: (options: object) => Promise<FileSystemFileHandle>;
  }
}

/** Saves a JSON text as a file. Chrome and Edge ask for the place, other browsers use the download folder. */
export const downloadFile = async (content: string, filename: string) => {
  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{
          description: 'JSON File',
          accept: { 'application/json': ['.json'] }
        }]
      });
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      return;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return; // User cancelled
      // Fall through to legacy method on other errors
    }
  }

  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
