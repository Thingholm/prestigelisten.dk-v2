import { uploadSnapshot } from "@/app/actions/snapshot";
import { toBlob } from "html-to-image";

export type ImageFormat = "twitter" | "instagram";

const dimensions: Record<ImageFormat, { width: number, height: number }> = {
    twitter: { width: 765, height: 400 },
    instagram: { width: 1080, height: 1350 },
};

export default function handleSnapshot(ref: React.RefObject<HTMLDivElement>, id: number, upload: boolean, locale: "en" | "da", token: string, format: ImageFormat, fileName: string) {
    if (ref.current === null) return;

    toBlob(ref.current, {
        quality: 1,
        ...dimensions[format],
        backgroundColor: "#ffffff",
        pixelRatio: 1,
    }).then(async (blob) => {
        if (!blob) throw new Error("Snapshot produced no image data");

        if (upload) {
            const formData = new FormData();
            formData.append("file", blob, `${id}.png`);

            const result = await uploadSnapshot(formData, id, locale, token);
            if (result.success) {
                console.log("Upload successful:", result.fileName);
            } else {
                console.error("Upload failed:", result.error);
            }
        } else {
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.download = fileName;
            link.href = url;
            link.click();
            URL.revokeObjectURL(url);
        }
    }).catch(err => {
        console.error(err);
        return "error";
    });

    return "success";
}
