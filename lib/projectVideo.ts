import type { ProjectVideo } from "@/data/projects";

// ======================================================
// LOGIC VIDEO PROJECT
// ======================================================
// Data project menyimpan identitas video, bukan URL embed.
// URL dibuat di sini agar pergantian penyedia tetap rapi.
// ======================================================

export function getProjectVideoEmbedUrl(video: ProjectVideo): string {
  if (video.provider === "cloudinary") {
    const params = new URLSearchParams({
      cloud_name: video.cloudName,
      public_id: video.publicId,
    });

    return `https://player.cloudinary.com/embed/?${params.toString()}`;
  }

  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}`;
}
