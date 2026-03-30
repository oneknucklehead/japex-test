import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateCarSlug } from "@/utils/helpers";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const slug = generateCarSlug(body.year, body.make, body.model, body.variant);

    const { data, error } = await supabase
      .from("cars")
      .insert({ ...body, slug })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) return NextResponse.json({ error: "Missing car id" }, { status: 400 });

    // Regenerate slug if identification fields changed
    if (updates.year || updates.make || updates.model || updates.variant) {
      const { data: existing } = await supabase
        .from("cars")
        .select("year, make, model, variant")
        .eq("id", id)
        .single();

      if (existing) {
        updates.slug = generateCarSlug(
          updates.year     ?? existing.year,
          updates.make     ?? existing.make,
          updates.model    ?? existing.model,
          updates.variant  ?? existing.variant
        );
      }
    }

    const { data, error } = await supabase
      .from("cars")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
