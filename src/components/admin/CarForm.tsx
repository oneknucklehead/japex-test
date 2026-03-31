"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X, Plus, Loader2 } from "lucide-react";
import Image from "next/image";

const BODY_TYPES = [
  "SUV",
  "Sedan",
  "Hatchback",
  "Ute",
  "Wagon",
  "Coupe",
  "Van",
  "People Mover",
];
const FUEL_TYPES = ["Petrol", "Diesel", "Hybrid", "Electric", "Plug-in Hybrid"];
const TRANSMISSIONS = ["Automatic", "Manual"];
const DRIVE_TYPES = ["FWD", "RWD", "AWD", "4WD"];
const CONDITIONS = ["Excellent", "Good", "Fair"];

interface CarFormProps {
  mode: "create" | "edit";
  car?: Record<string, unknown>;
}

export function CarForm({ mode, car }: CarFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [form, setForm] = useState({
    make: (car?.make as string) ?? "",
    model: (car?.model as string) ?? "",
    variant: (car?.variant as string) ?? "",
    year: (car?.year as number) ?? new Date().getFullYear(),
    body_type: (car?.body_type as string) ?? "SUV",
    fuel_type: (car?.fuel_type as string) ?? "Petrol",
    transmission: (car?.transmission as string) ?? "Automatic",
    drive_type: (car?.drive_type as string) ?? "FWD",
    engine: (car?.engine as string) ?? "",
    odometer_km: (car?.odometer_km as number) ?? 0,
    color_exterior: (car?.color_exterior as string) ?? "",
    color_interior: (car?.color_interior as string) ?? "",
    seats: (car?.seats as number) ?? 5,
    doors: (car?.doors as number) ?? 4,
    rego: (car?.rego as string) ?? "",
    price: (car?.price as number) ?? 0,
    was_price: (car?.was_price as number) ?? "",
    description: (car?.description as string) ?? "",
    features: ((car?.features as string[]) ?? []).join("\n"),
    condition: (car?.condition as string) ?? "Good",
    is_featured: (car?.is_featured as boolean) ?? false,
    is_published: (car?.is_published as boolean) ?? true,
    is_sold: (car?.is_sold as boolean) ?? false,
  });

  const [images, setImages] = useState<
    { url: string; file?: File; id?: string }[]
  >(
    ((car?.images ?? []) as { url: string; id: string; position?: number }[])
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map((img) => ({ url: img.url, id: img.id })),
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleImageFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const previews = files.map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));
    setImages((prev) => [...prev, ...previews]);
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        year: Number(form.year),
        odometer_km: Number(form.odometer_km),
        price: Number(form.price),
        was_price: form.was_price ? Number(form.was_price) : null,
        seats: Number(form.seats),
        doors: Number(form.doors),
        features: form.features
          .split("\n")
          .map((f) => f.trim())
          .filter(Boolean),
        ...(isEdit ? { id: car?.id } : {}),
      };

      // Save car
      const carRes = await fetch("/api/admin/cars", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!carRes.ok) {
        const data = await carRes.json();
        throw new Error(data.error ?? "Failed to save car.");
      }

      const { data: savedCar } = await carRes.json();
      const carId = savedCar.id;

      // Upload new images
      const newImages = images.filter((img) => img.file);
      if (newImages.length > 0) {
        setUploading(true);
        for (let i = 0; i < newImages.length; i++) {
          const img = newImages[i];
          if (!img.file) continue;
          const fd = new FormData();
          fd.append("file", img.file);
          fd.append("car_id", carId);
          fd.append("position", String(images.indexOf(img)));
          await fetch("/api/admin/images", { method: "POST", body: fd });
        }
        setUploading(false);
      }

      router.push("/admin/cars");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
      setUploading(false);
    }
  }

  const inputClass = "input text-sm";
  const selectClass = "input text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Identification */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">
          Vehicle Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="label">Make *</label>
            <input
              name="make"
              required
              value={form.make}
              onChange={handleChange}
              className={inputClass}
              placeholder="Toyota"
            />
          </div>
          <div>
            <label className="label">Model *</label>
            <input
              name="model"
              required
              value={form.model}
              onChange={handleChange}
              className={inputClass}
              placeholder="RAV4"
            />
          </div>
          <div>
            <label className="label">Variant</label>
            <input
              name="variant"
              value={form.variant}
              onChange={handleChange}
              className={inputClass}
              placeholder="XSE (AWD) Hybrid"
            />
          </div>
          <div>
            <label className="label">Year *</label>
            <input
              name="year"
              type="number"
              required
              min={1990}
              max={new Date().getFullYear() + 1}
              value={form.year}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label className="label">Registration</label>
            <input
              name="rego"
              value={form.rego}
              onChange={handleChange}
              className={inputClass}
              placeholder="ABC123"
            />
          </div>
          <div>
            <label className="label">Condition</label>
            <select
              name="condition"
              value={form.condition}
              onChange={handleChange}
              className={selectClass}
            >
              {CONDITIONS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">
          Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="label">Body Type</label>
            <select
              name="body_type"
              value={form.body_type}
              onChange={handleChange}
              className={selectClass}
            >
              {BODY_TYPES.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Fuel Type</label>
            <select
              name="fuel_type"
              value={form.fuel_type}
              onChange={handleChange}
              className={selectClass}
            >
              {FUEL_TYPES.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Transmission</label>
            <select
              name="transmission"
              value={form.transmission}
              onChange={handleChange}
              className={selectClass}
            >
              {TRANSMISSIONS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Drive Type</label>
            <select
              name="drive_type"
              value={form.drive_type}
              onChange={handleChange}
              className={selectClass}
            >
              {DRIVE_TYPES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Engine</label>
            <input
              name="engine"
              value={form.engine}
              onChange={handleChange}
              className={inputClass}
              placeholder="2.5L 4-Cyl Hybrid"
            />
          </div>
          <div>
            <label className="label">Odometer (km)</label>
            <input
              name="odometer_km"
              type="number"
              min={0}
              value={form.odometer_km}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label className="label">Exterior Colour</label>
            <input
              name="color_exterior"
              value={form.color_exterior}
              onChange={handleChange}
              className={inputClass}
              placeholder="Pearl White"
            />
          </div>
          <div>
            <label className="label">Interior Colour</label>
            <input
              name="color_interior"
              value={form.color_interior}
              onChange={handleChange}
              className={inputClass}
              placeholder="Black Leather"
            />
          </div>
          <div>
            <label className="label">Seats</label>
            <input
              name="seats"
              type="number"
              min={1}
              max={12}
              value={form.seats}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">
          Pricing
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Price (₹ or $) *</label>
            <input
              name="price"
              type="number"
              required
              min={0}
              value={form.price}
              onChange={handleChange}
              className={inputClass}
              placeholder="48990"
            />
          </div>
          <div>
            <label className="label">
              Was Price (optional, for sale badge)
            </label>
            <input
              name="was_price"
              type="number"
              min={0}
              value={form.was_price}
              onChange={handleChange}
              className={inputClass}
              placeholder="55000"
            />
          </div>
        </div>
      </section>

      {/* Description & Features */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">
          Content
        </h2>
        <div>
          <label className="label">Description</label>
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            className="input text-sm resize-none"
            placeholder="Write a compelling description of this vehicle…"
          />
        </div>
        <div>
          <label className="label">Features (one per line)</label>
          <textarea
            name="features"
            rows={6}
            value={form.features}
            onChange={handleChange}
            className="input text-sm resize-none font-mono text-xs"
            placeholder={
              "Apple CarPlay\nReversing Camera\nHeated Seats\nSunroof"
            }
          />
        </div>
      </section>

      {/* Images */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">
          Photos
        </h2>
        <p className="text-xs text-gray-400">
          First image will be used as the cover. Drag to reorder (coming soon).
        </p>

        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative w-28 h-20 rounded-xl overflow-hidden group border border-gray-100"
            >
              <Image
                src={img.url}
                alt={`Car photo ${i + 1}`}
                fill
                className="object-cover"
                sizes="112px"
              />
              {i === 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-brand-600/80 text-white text-[10px] text-center py-0.5 font-medium">
                  Cover
                </div>
              )}
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            </div>
          ))}

          {/* Upload button */}
          <label className="w-28 h-20 rounded-xl border-2 border-dashed border-gray-200 hover:border-brand-400 flex flex-col items-center justify-center cursor-pointer transition-colors text-gray-400 hover:text-brand-600">
            <Upload size={18} />
            <span className="text-xs mt-1">Add Photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={handleImageFiles}
            />
          </label>
        </div>
      </section>

      {/* Visibility */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 border-b border-gray-100 pb-3 mb-4">
          Visibility & Status
        </h2>
        <div className="flex flex-wrap gap-6">
          {[
            { name: "is_published", label: "Published (visible on site)" },
            { name: "is_featured", label: "Featured (shown on homepage)" },
            { name: "is_sold", label: "Mark as Sold" },
          ].map((toggle) => (
            <label
              key={toggle.name}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <input
                type="checkbox"
                name={toggle.name}
                checked={form[toggle.name as keyof typeof form] as boolean}
                onChange={handleChange}
                className="w-4 h-4 accent-brand-600 rounded"
              />
              <span className="text-sm text-gray-700">{toggle.label}</span>
            </label>
          ))}
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Submit */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="btn-primary"
        >
          {saving || uploading ? (
            <span className="flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              {uploading ? "Uploading images…" : "Saving…"}
            </span>
          ) : isEdit ? (
            "Save Changes"
          ) : (
            "Create Listing"
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
