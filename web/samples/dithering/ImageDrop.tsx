"use client";

import { useEffect, useRef } from "react";

type Props = {
  onImage: (image: ImageBitmap, name: string) => void;
  /** The file could not be read as a picture. */
  onError: () => void;
  onReset: () => void;
};

/**
 * Makes the template's two buttons do what they say in the samples that process pictures: the first opens the file
 * picker, the second goes back to the sample's own picture, and a file can also be dropped anywhere on the sample.
 * The picture is read in the page and sent nowhere. Must be a direct child of the sample's root.
 */
export function ImageDrop(props: Props) {
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(props);

  useEffect(() => {
    latest.current = props;
  });

  useEffect(() => {
    const picker = input.current;
    const root = picker?.parentElement;
    if (!picker || !root) return;
    const read = async (file: File | undefined) => {
      if (!file) return;
      try {
        latest.current.onImage(await createImageBitmap(file), file.name);
      } catch {
        latest.current.onError();
      }
    };
    const changed = () => {
      void read(picker.files?.[0]);
      picker.value = "";
    };
    const over = (event: DragEvent) => {
      if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
    };
    const drop = (event: DragEvent) => {
      if (!event.dataTransfer?.files.length) return;
      event.preventDefault();
      void read(event.dataTransfer.files[0]);
    };
    const open = () => picker.click();
    const reset = () => latest.current.onReset();
    const primary = root.querySelector('[data-part="button"][data-variant="primary"]');
    const secondary = root.querySelector('[data-part="button"][data-variant="secondary"]');
    picker.addEventListener("change", changed);
    root.addEventListener("dragover", over);
    root.addEventListener("drop", drop);
    primary?.addEventListener("click", open);
    secondary?.addEventListener("click", reset);
    return () => {
      picker.removeEventListener("change", changed);
      root.removeEventListener("dragover", over);
      root.removeEventListener("drop", drop);
      primary?.removeEventListener("click", open);
      secondary?.removeEventListener("click", reset);
    };
  }, []);

  return <input ref={input} type="file" accept="image/*" hidden />;
}

/**
 * Brightness (0..1) of a picture cropped to a grid. With a `gain` the greys are multiplied by it, less `black`; without one they
 * are stretched so that the darkest and lightest parts of an unknown picture use the full range.
 */
export function tonesOf(image: CanvasImageSource & { width: number; height: number }, cols: number, rows: number, { cellRatio = 1, gain = 0, black = 0 } = {}): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return new Float32Array(cols * rows);
  context.imageSmoothingQuality = "high";
  const ratio = (cols * cellRatio) / rows;
  const width = Math.min(image.width, image.height * ratio);
  const height = width / ratio;
  context.fillStyle = "#000";
  context.fillRect(0, 0, cols, rows);
  context.drawImage(image, (image.width - width) / 2, (image.height - height) / 2, width, height, 0, 0, cols, rows);
  const { data } = context.getImageData(0, 0, cols, rows);
  const tones = Float32Array.from({ length: cols * rows }, (_, i) => (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255);
  if (gain) return tones.map((tone) => Math.max(0, tone * gain - black));
  const sorted = Float32Array.from(tones).sort();
  const low = sorted[Math.floor(sorted.length * 0.02)];
  const high = Math.max(low + 0.05, sorted[Math.floor(sorted.length * 0.98)]);
  return tones.map((tone) => Math.min(1, Math.max(0, (tone - low) / (high - low))));
}
