import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  // Delete car images from storage first
  const { data: images } = await supabase
    .from("car_images")
    .select("url")
    .eq("car_id", id);

  if (images && images.length > 0) {
    const paths = images.map((img) => {
      // Extract storage path from full URL
      const url = new URL(img.url);
      return url.pathname.split("/car-images/")[1];
    }).filter(Boolean);

    if (paths.length > 0) {
      await supabase.storage.from("car-images").remove(paths);
    }
  }

  // Delete car record (cascade deletes car_images rows)
  const { error } = await supabase.from("cars").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
