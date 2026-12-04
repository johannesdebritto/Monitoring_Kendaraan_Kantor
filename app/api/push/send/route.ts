import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const token = process.env.FONNTE_TOKEN;
    const target = process.env.WA_ATASAN;

    if (!token || !target) {
      return NextResponse.json(
        { error: "FONNTE_TOKEN atau WA_ATASAN belum diatur" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const {
      namaStaf = "Staf",
      kendaraan = "Kendaraan Dinas",
      tujuan = "-",
      tanggal = "-",
    } = body;

    const appUrl = "https://monitoring-armada-sugar-tts.vercel.app/";

    const message = [
      "*PERCOBAAN",
      "*PENGAJUAN PENGGUNAAN KENDARAAN*",
      "",
      `👤 *Pemohon:* ${namaStaf}`,
      `🚗 *Kendaraan:* ${kendaraan}`,
      `📍 *Tujuan:* ${tujuan}`,
      `📅 *Waktu:* ${tanggal}`,
      "",
      "Silakan tinjau & setujui pengajuan melalui aplikasi:",
      appUrl,
    ].join("\n");

    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        target: target,
        message: message,
        countryCode: "62",
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
      return NextResponse.json(
        { error: result.reason || "Gagal mengirim pesan WhatsApp" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}