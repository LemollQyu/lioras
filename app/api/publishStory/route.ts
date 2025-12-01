import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(req: Request) {
  try {
    // Ambil form data dari client
    const formData = await req.formData();

    const name = formData.get("name")?.toString();
    const title = formData.get("title")?.toString();
    const about = formData.get("about")?.toString();
    const content = formData.get("content")?.toString();
    const file = formData.get("image") as File | null;
     const userId = formData.get("user_id")?.toString();

    if (!name || !title) {
      return NextResponse.json(
        { error: "Name & Title wajib diisi!" },
        { status: 400 }
      );
    }

    let imageUrl: string | null = null;

    // ========== UPLOAD GAMBAR KE STORAGE ==========
    if (file) {
      const filePath = `images/${Date.now()}-${file.name}`;

      const arrayBuffer = await file.arrayBuffer();
      const buffer = new Uint8Array(arrayBuffer);

      const { error: uploadError } = await supabase.storage
        .from("stories")
        .upload(filePath, buffer, {
          contentType: file.type,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Gagal upload gambar!" },
          { status: 500 }
        );
      }

      const { data } = supabase.storage
        .from("stories")
        .getPublicUrl(filePath);

      imageUrl = data.publicUrl;
    }

    // ========= INSERT KE TABLE ==========
    const { error: insertError } = await supabase.from("stories").insert({
      name,
      title,
      about,
      content,
      image_url: imageUrl,
      user_id: userId,
    });

    if (insertError) {
      return NextResponse.json(
        { error: "Gagal insert story!" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Terjadi error server" },
      { status: 500 }
    );
  }
}
