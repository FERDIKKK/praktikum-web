/** @format */

"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getWatchlist(searchQuery?: string) {
  const query = (searchQuery || "").trim();

  if (!query) {
    return await prisma.avengersWatchlist.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  return await prisma.avengersWatchlist.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { phase: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createWatchItem(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const phase = String(formData.get("phase") || "Phase 1–3").trim();
  const isWatched = formData.get("isWatched") === "true";

  if (!title) return;

  await prisma.avengersWatchlist.create({
    data: {
      title,
      phase,
      isWatched,
    },
  });

  revalidatePath("/");
}

export async function toggleWatched(formData: FormData) {
  const id = Number(formData.get("id"));
  const currentStatus = formData.get("isWatched") === "true";

  if (!id) return;

  await prisma.avengersWatchlist.update({
    where: { id },
    data: { isWatched: !currentStatus },
  });

  revalidatePath("/");
}

export async function updateWatchItem(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const phase = String(formData.get("phase") || "").trim();

  if (!id || !title || !phase) return;

  await prisma.avengersWatchlist.update({
    where: { id },
    data: { title, phase },
  });

  revalidatePath("/");
}

export async function deleteWatchItem(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.avengersWatchlist.delete({
    where: { id },
  });

  revalidatePath("/");
}
