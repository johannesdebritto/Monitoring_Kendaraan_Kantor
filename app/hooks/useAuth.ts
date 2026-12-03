"use client";

import { useState, useEffect } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

export type UserRole = "staf" | "atasan";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<UserRole>("staf");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncAuth = async (nextSession: Session | null) => {
      setSession(nextSession);

      if (!nextSession?.user) {
        setRole("staf");
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", nextSession.user.id)
        .single();

      setRole(data?.role === "atasan" ? "atasan" : "staf");
      setLoading(false);
    };

    supabase.auth.getSession().then(({ data }) => syncAuth(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      syncAuth(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const logout = () => supabase.auth.signOut();

  return { session, role, loading, logout };
}