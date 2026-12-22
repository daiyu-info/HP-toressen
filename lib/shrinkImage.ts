/**
 * 選んだ写真を、送れる大きさ（長いほうが max 画素の JPEG）に縮める。ブラウザで使う。
 * スマホの写真は数MBあるため、そのままでは送れない。
 */
export function shrinkImage(file: File, max: number, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k);
      c.height = Math.round(img.naturalHeight * k);
      const g = c.getContext("2d");
      if (!g) return reject(new Error("canvas"));
      g.fillStyle = "#FFFFFF";
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("この写真は読み込めませんでした"));
    };
    img.src = url;
  });
}
