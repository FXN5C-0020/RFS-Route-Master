import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error("Could not read exported file"));
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const comma = dataUrl.indexOf(",");
      if (comma < 0) {
        reject(new Error("Could not encode exported file"));
        return;
      }
      resolve(dataUrl.slice(comma + 1));
    };
    reader.readAsDataURL(blob);
  });
}

export async function shareBlobForExport(blob, fileName) {
  const safeName = String(fileName || "RFS-Route-Master-export.bin").replace(/[\\/\0-\x1F]/g, "_");
  const data = await blobToBase64(blob);
  await Filesystem.writeFile({
    path: safeName,
    data,
    directory: Directory.Cache,
    recursive: true,
  });
  const { uri } = await Filesystem.getUri({
    path: safeName,
    directory: Directory.Cache,
  });
  await Share.share({
    title: safeName,
    text: "RFS Route Master export",
    files: [uri],
    dialogTitle: "选择导出或保存方式",
  });
}
