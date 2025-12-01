import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const uuid = searchParams.get("uuid");

    if (!uuid) {
      return NextResponse.json(
        { success: false, error: "UUID tidak ditemukan" },
        { status: 400 }
      );
    }

    // Ambil story berdasarkan ID
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .eq("id", uuid)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { success: false, error: "Story tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Server error: " + err.message },
      { status: 500 }
    );
  }
}
