"use client";

import { createClient } from "@supabase/supabase-js";

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function subscribePush(userId: string, role: string) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    throw new Error("Browser ini belum mendukung notifikasi push.");
  }

  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  if (!vapidPublicKey) {
    throw new Error("VAPID Public Key belum terbaca.");
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new Error("Izin notifikasi ditolak atau belum diizinkan.");
  }

  const registration = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;

  const existingSub = await registration.pushManager.getSubscription();
  const subscription =
    existingSub ||
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    }));

  const json = subscription.toJSON();
  const endpoint = json.endpoint;
  const p256dh = json.keys?.p256dh;
  const auth = json.keys?.auth;

  if (!endpoint || !p256dh || !auth) {
    throw new Error("Data langganan notifikasi tidak lengkap.");
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { error } = await supabase.from("push_subscriptions").upsert(
    {
      user_id: userId,
      role,
      endpoint,
      p256dh,
      auth,
    },
    { onConflict: "endpoint" }
  );

  if (error) {
    throw new Error(error.message);
  }

  return subscription;
}

export interface PayloadNotifPengajuan {
  namaStaf?: string;
  kendaraan?: string;
  tujuan?: string;
  url?: string;
}

export function kirimNotifPengajuan(payload: PayloadNotifPengajuan) {
  fetch("/api/push/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      namaStaf: payload.namaStaf || "Staf",
      kendaraan: payload.kendaraan || "kendaraan dinas",
      tujuan: payload.tujuan || "",
      url: payload.url || "/",
    }),
  }).catch((err) => console.error("Gagal memicu push notif:", err));
}