"use client";

import { useState } from "react";
import api from "@/lib/axios";

export function useUpgradePlan() {
  const [loading, setLoading] = useState(false);

  const upgrade = async () => {
    try {
      setLoading(true);

      const res = await api.post("/users/upgrade");

      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { upgrade, loading };
}
