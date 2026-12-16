import { useEffect, useState } from "react";
import service from "../Appwrite/confg";

function AppwriteImage({ fileId, alt, className = "" }) {
  const [imageState, setImageState] = useState({ fileId: "", url: "" });

  useEffect(() => {
    if (!fileId) return;

    let active = true;
    let blobUrl = "";

    service.fetchFileUrl(fileId).then(({ url, isBlob }) => {
      if (!active) {
        if (isBlob && url) URL.revokeObjectURL(url);
        return;
      }
      if (isBlob) blobUrl = url;
      setImageState({ fileId, url });
    });

    return () => {
      active = false;
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [fileId]);

  const src = imageState.fileId === fileId ? imageState.url : "";
  if (!fileId || !src) return null;

  return <img src={src} alt={alt} className={className} />;
}

export default AppwriteImage;
