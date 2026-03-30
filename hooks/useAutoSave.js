"use client";

import { useEffect, useRef } from "react";
import api from "@/lib/axios";

export function useAutoSave(projectId, canvas) {
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!canvas || !projectId) return;

    const handleChange = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(async () => {
        try {
          const canvasState = canvas.toJSON();

          await api.patch(`/projects/${projectId}`, {
            canvasState,
          });
        } catch (err) {
          console.error("Auto-save failed", err);
        }
      }, 3000); // save after 3 seconds of inactivity
    };

    canvas.on("object:added", handleChange);
    canvas.on("object:modified", handleChange);
    canvas.on("object:removed", handleChange);

    return () => {
      canvas.off("object:added", handleChange);
      canvas.off("object:modified", handleChange);
      canvas.off("object:removed", handleChange);
    };
  }, [canvas, projectId]);
}
