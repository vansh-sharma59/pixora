"use client";

import api from "@/lib/axios";

export function useCreateProject() {
  const createProject = async (data) => {
    const res = await api.post("/projects", data);
    return res.data;
  };

  return { createProject };
}
