import { NextResponse } from "next/server";
import webpush from "web-push";
import { createClient } from "@supabase/supabase-js";

webpush.setVapidDetails(
  "mailto:admin@monitoringkendaraan.app",
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      namaStaf = "Staf",
      kendaraan = "kendaraan dinas",
      tujuan = "",
      url = "/",
    } = body;

    // Pakai SERVICE_ROLE_KEY agar server bisa membaca daftar HP milik semua atasan
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: subscriptions, error } = await supabaseAdmin
      .from("push_subscriptions")
      .select("*")
      .eq("role", "atasan");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json({
        message: "Tidak ada perangkat atasan yang mengaktifkan notifikasi.",
      });
    }

    const payload = JSON.stringify({
      title: "Pengajuan Penggunaan Kendaraan",
      body: tujuan
        ? `${namaStaf} mengajukan penggunaan ${kendaraan} dengan tujuan ${tujuan}. Mohon tinjau pengajuan ini.`
        : `${namaStaf} mengajukan penggunaan ${kendaraan}. Terdapat pengajuan baru yang memerlukan persetujuan Anda.`,
      url,
    });

    const results = await Promise.allSettled(
      subscriptions.map(async (sub) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: sub.endpoint,
              keys: {
                p256dh: sub.p256dh,
                auth: sub.auth,
              },
            },
            payload
          );
        } catch (err: any) {
          // Hapus otomatis dari database jika izin notif di HP atasan sudah dicabut/expired
          if (err.statusCode === 404 || err.statusCode === 410) {
            await supabaseAdmin
              .from("push_subscriptions")
              .delete()
              .eq("id", sub.id);
          }
          throw err;
        }
      })
    );

    return NextResponse.json({ success: true, sent: results.length });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal mengirim notifikasi" },
      { status: 500 }
    );
  }
}