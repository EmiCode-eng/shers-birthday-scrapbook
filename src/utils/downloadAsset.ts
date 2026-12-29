/**
 * Descarga un archivo estático (por ejemplo, la carta escaneada) usando Blob + Object URL
 * para forzar la descarga directa en navegadores móviles y de escritorio.
 * Conserva la extensión real del archivo fuente si difiere de la configurada
 * (útil mientras se usa el placeholder .svg antes de cambiar a .jpg/.webp).
 */
export async function downloadAsset(
  src: string,
  preferredFilename: string,
): Promise<void> {
  const cleanSrc = src.split('?')[0].split('#')[0];
  const srcExt = cleanSrc.includes('.') ? cleanSrc.split('.').pop()?.toLowerCase() : undefined;
  const knownExts = ['svg', 'jpg', 'jpeg', 'png', 'webp'];
  const baseName = preferredFilename.replace(/\.[^.]+$/, '');
  const filename =
    srcExt && knownExts.includes(srcExt) && !preferredFilename.toLowerCase().endsWith(`.${srcExt}`)
      ? `${baseName}.${srcExt}`
      : preferredFilename;

  const triggerLink = (href: string) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  try {
    const response = await fetch(src);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    triggerLink(blobUrl);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  } catch {
    // Respaldo para entornos locales restringidos (por ejemplo, file://)
    triggerLink(src);
  }
}
