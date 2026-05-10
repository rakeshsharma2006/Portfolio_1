export interface DownloadFileOptions {
  url: string;
  filename: string;
}

export async function downloadFile({ url, filename }: DownloadFileOptions) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("File unavailable");
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}
