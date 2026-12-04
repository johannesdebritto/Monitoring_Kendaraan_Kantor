"use client";

import { useState } from "react";
import { subscribePush } from "@/lib/pushClient";

interface EnablePushButtonProps {
  userId: string;
  role: string;
}

export default function EnablePushButton({ userId, role }: EnablePushButtonProps) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleEnable = async () => {
    setLoading(true);
    setStatus("idle");
    setMessage("");

    try {
      await subscribePush(userId, role);
      setStatus("success");
      setMessage("Notifikasi aktif di perangkat ini.");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Gagal mengaktifkan notifikasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleEnable}
        disabled={loading}
        className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Mengaktifkan..." : "Aktifkan Notifikasi"}
      </button>
      {message && (
        <p className={`text-xs ${status === "success" ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}
    </div>
  );
}