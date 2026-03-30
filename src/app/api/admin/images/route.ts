import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const file     = formData.get("file") as File;
    const carId    = formData.get("car_id") as string;
    const position = Number(formData.get("position") ?? 0);

    if (!file || !carId) {
      return NextResponse.json({ error: "file and car_id are required" }, { status: 400 });
    }

    // Sanitise filename and build storage path
    const ext      = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const filename = `${carId}/${Date.now()}-${position}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("car-images")
      .upload(filename, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from("car-images")
      .getPublicUrl(filename);

    // Persist image record
    const { data, error: dbError } = await supabase
      .from("car_images")
      .insert({ car_id: carId, url: publicUrl, alt: file.name, position })
      .select()
      .single();

    if (dbError) throw dbError;

    return NextResponse.json({ data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
