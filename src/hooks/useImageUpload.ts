"use client";

import { useState, useCallback } from "react";

interface UploadedImage {
  id: string;
  url: string;
  position: number;
}

export function useImageUpload(carId: string) {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImages = useCallback(
    async (files: File[]) => {
      setUploading(true);
      setError(null);

      try {
        const startPosition = images.length;

        const results = await Promise.all(
          files.map(async (file, idx) => {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("car_id", carId);
            formData.append("position", String(startPosition + idx));

            const res = await fetch("/api/admin/images", {
              method: "POST",
              body: formData,
            });

            if (!res.ok) {
              const err = await res.json();
              throw new Error(err.error ?? "Upload failed");
            }

            const { data } = await res.json();
            return data as UploadedImage;
          })
        );

        setImages((prev) => [...prev, ...results]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [carId, images.length]
  );

  const removeImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }, []);

  const reorderImages = useCallback((fromIndex: number, toIndex: number) => {
    setImages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next.map((img, i) => ({ ...img, position: i }));
    });
  }, []);

  return { images, setImages, uploading, error, uploadImages, removeImage, reorderImages };
}
