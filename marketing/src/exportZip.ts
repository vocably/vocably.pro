import { zip } from 'fflate';
import { toBlob } from 'html-to-image';

type Files = Record<string, Uint8Array>;

type OnProgress = (done: number, total: number) => void;

const renderPng = async (node: HTMLElement) => {
  // Web fonts that are still loading would fall back in the PNG.
  await document.fonts.ready;
  const blob = await toBlob(node, {
    width: node.offsetWidth,
    height: node.offsetHeight,
    pixelRatio: 1,
    // The node is scaled down for preview; export it unscaled.
    style: { transform: 'none' },
  });
  if (!blob) throw new Error('html-to-image returned no image');
  return new Uint8Array(await blob.arrayBuffer());
};

const createZip = (files: Files) =>
  new Promise<Uint8Array>((resolve, reject) =>
    // PNGs are already compressed, so store them as is.
    zip(files, { level: 0 }, (error, data) =>
      error ? reject(error) : resolve(data)
    )
  );

const download = (data: Uint8Array, name: string) => {
  const url = URL.createObjectURL(
    new Blob([data as Uint8Array<ArrayBuffer>], { type: 'application/zip' })
  );
  const link = document.createElement('a');
  link.download = name;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url));
};

// Renders every [data-canvas] inside `root` into `<prefix><platform>.png`.
const renderFiles = async (
  root: HTMLElement,
  prefix: string,
  files: Files,
  onProgress?: OnProgress
) => {
  // Images that are still decoding would come out blank.
  await Promise.all(
    [...root.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))
  );
  const canvases = [...root.querySelectorAll<HTMLElement>('[data-canvas]')];
  onProgress?.(0, canvases.length);
  // One at a time: html-to-image clones the whole subtree for every capture.
  for (const [done, node] of canvases.entries()) {
    files[`${prefix}${node.dataset.platform}.png`] = await renderPng(node);
    onProgress?.(done + 1, canvases.length);
  }
};

const encodeText = (text: string) => new TextEncoder().encode(`${text}\n`);

// Exports every image inside `root` into `<name>.zip`: `telegram.png`,
// `discord.png`, … and the post text as `text.txt`.
export const exportZip = async (
  root: HTMLElement,
  name: string,
  text: string,
  onProgress?: OnProgress
) => {
  const files: Files = { 'text.txt': encodeText(text) };
  await renderFiles(root, '', files, onProgress);
  download(await createZip(files), `${name}.zip`);
};

// Exports `items` into `<name>.zip`, with one folder per id holding its
// images and its `text.txt`. `show(id)` must render that id's images into
// the returned node before it resolves.
export const exportAllZip = async (
  name: string,
  items: { id: string; text: string }[],
  show: (id: string) => Promise<HTMLElement>,
  onProgress?: (id: string, done: number, total: number) => void
) => {
  const files: Files = {};
  for (const { id, text } of items) {
    files[`${id}/text.txt`] = encodeText(text);
    await renderFiles(await show(id), `${id}/`, files, (done, total) =>
      onProgress?.(id, done, total)
    );
  }
  download(await createZip(files), `${name}.zip`);
};
