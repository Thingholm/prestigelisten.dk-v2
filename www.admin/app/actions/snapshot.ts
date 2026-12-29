"use server";

import { createClient } from "@/lib/supabase/server";

export async function uploadSnapshot(formData: FormData, id: number, locale: "en" | "da", token: string) {
    const file = formData.get("file") as Blob;
    const fileName = `${id}.png`;
    const supabase = await createClient();

    const { error } = await supabase.storage
        .from(`${locale}_twitter-images`)
        .upload(fileName, file, {
            upsert: true,
            contentType: "image/png",
        });

    if (error) {
        console.error("Upload failed:", error);
        return { success: false, error: "Upload failed" };
    }

    await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/revalidate`, {
        method: "POST",
        headers: { authorization: `Bearer ${token}` },
    }).catch(err => console.error("Revalidate failed:", err));

    return { success: true, fileName };
}
