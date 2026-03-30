"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  RotateCcw,
  RotateCw,
  Crop,
  Expand,
  Sliders,
  Palette,
  Maximize2,
  ChevronDown,
  Text,
  RefreshCcw,
  Loader2,
  Eye,
  Save,
  Download,
  FileImage,
  Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { useRouter } from "next/navigation";
import { useCanvas } from "@/context/context";
import { usePlanAccess } from "@/hooks/use-plan-access";
import { UpgradeModal } from "@/components/upgrade-modal";
import { FabricImage } from "fabric";
import { toast } from "sonner";
import api from "@/lib/axios";

const TOOLS = [
  { id: "resize", label: "Resize", icon: Expand },
  { id: "crop", label: "Crop", icon: Crop },
  { id: "adjust", label: "Adjust", icon: Sliders },
  { id: "text", label: "Text", icon: Text },
  { id: "background", label: "AI Background", icon: Palette, proOnly: true },
  {
    id: "ai_extender",
    label: "AI Image Extender",
    icon: Maximize2,
    proOnly: true,
  },
  { id: "ai_edit", label: "AI Editing", icon: Eye, proOnly: true },
];

const EXPORT_FORMATS = [
  {
    format: "PNG",
    quality: 1.0,
    label: "PNG (High Quality)",
    extension: "png",
  },
  {
    format: "JPEG",
    quality: 0.9,
    label: "JPEG (90% Quality)",
    extension: "jpg",
  },
  {
    format: "JPEG",
    quality: 0.8,
    label: "JPEG (80% Quality)",
    extension: "jpg",
  },
  {
    format: "WEBP",
    quality: 0.9,
    label: "WebP (90% Quality)",
    extension: "webp",
  },
];

export function EditorTopBar({ project }) {
  const router = useRouter();

  const { activeTool, onToolChange, canvasEditor } = useCanvas();
  const { hasAccess, canExport, isFree } = usePlanAccess();

  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const [user, setUser] = useState(null);

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [restrictedTool, setRestrictedTool] = useState(null);

  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [isUndoRedoOperation, setIsUndoRedoOperation] = useState(false);

  // Fetch current user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/users/me");
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };

    fetchUser();
  }, []);

  const saveToUndoStack = () => {
    if (!canvasEditor || isUndoRedoOperation) return;

    const canvasState = JSON.stringify(canvasEditor.toJSON());

    setUndoStack((prev) => {
      const newStack = [...prev, canvasState];
      if (newStack.length > 20) newStack.shift();
      return newStack;
    });

    setRedoStack([]);
  };

  useEffect(() => {
    if (!canvasEditor) return;

    setTimeout(() => {
      const initialState = JSON.stringify(canvasEditor.toJSON());
      setUndoStack([initialState]);
    }, 1000);

    const handleCanvasModified = () => {
      if (!isUndoRedoOperation) {
        setTimeout(saveToUndoStack, 500);
      }
    };

    canvasEditor.on("object:modified", handleCanvasModified);
    canvasEditor.on("object:added", handleCanvasModified);
    canvasEditor.on("object:removed", handleCanvasModified);

    return () => {
      canvasEditor.off("object:modified", handleCanvasModified);
      canvasEditor.off("object:added", handleCanvasModified);
      canvasEditor.off("object:removed", handleCanvasModified);
    };
  }, [canvasEditor]);

  const handleUndo = async () => {
    if (!canvasEditor || undoStack.length <= 1) return;

    setIsUndoRedoOperation(true);

    try {
      const currentState = JSON.stringify(canvasEditor.toJSON());
      setRedoStack((prev) => [...prev, currentState]);

      const newUndoStack = [...undoStack];
      newUndoStack.pop();
      const previousState = newUndoStack[newUndoStack.length - 1];

      await canvasEditor.loadFromJSON(JSON.parse(previousState));
      canvasEditor.requestRenderAll();

      setUndoStack(newUndoStack);

      toast.success("Undid last action");
    } catch (error) {
      toast.error("Undo failed");
    }

    setTimeout(() => setIsUndoRedoOperation(false), 100);
  };

  const handleRedo = async () => {
    if (!canvasEditor || redoStack.length === 0) return;

    setIsUndoRedoOperation(true);

    try {
      const newRedoStack = [...redoStack];
      const nextState = newRedoStack.pop();

      const currentState = JSON.stringify(canvasEditor.toJSON());
      setUndoStack((prev) => [...prev, currentState]);

      await canvasEditor.loadFromJSON(JSON.parse(nextState));
      canvasEditor.requestRenderAll();

      setRedoStack(newRedoStack);

      toast.success("Redid last action");
    } catch {
      toast.error("Redo failed");
    }

    setTimeout(() => setIsUndoRedoOperation(false), 100);
  };

  const handleManualSave = async () => {
    if (!canvasEditor || !project) return;

    try {
      setIsSaving(true);

      const canvasJSON = canvasEditor.toJSON();

      await api.patch(`/projects/${project._id}`, {
        canvasState: canvasJSON,
      });

      toast.success("Project saved");
    } catch {
      toast.error("Save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetToOriginal = async () => {
    if (!canvasEditor || !project?.originalImageUrl) return;

    try {
      canvasEditor.clear();
      canvasEditor.backgroundColor = "#ffffff"; // ✅ restore background after clear

      const fabricImage = await FabricImage.fromURL(project.originalImageUrl, {
        crossOrigin: "anonymous",
      });

      const imgAspectRatio = fabricImage.width / fabricImage.height;
      const canvasAspectRatio = project.width / project.height;

      let scaleX, scaleY;

      if (imgAspectRatio > canvasAspectRatio) {
        scaleX = project.width / fabricImage.width;
        scaleY = scaleX;
      } else {
        scaleY = project.height / fabricImage.height;
        scaleX = scaleY;
      }

      fabricImage.set({
        left: project.width / 2,
        top: project.height / 2,
        originX: "center",
        originY: "center",
        scaleX,
        scaleY,
        selectable: true,
        evented: true,
      });

      canvasEditor.add(fabricImage);
      canvasEditor.requestRenderAll();

      const canvasJSON = canvasEditor.toJSON();

      await api.patch(`/projects/${project._id}`, {
        canvasState: canvasJSON,
        currentImageUrl: project.originalImageUrl,
      });

      toast.success("Reset to original");
    } catch {
      toast.error("Reset failed");
    }
  };

  const handleExport = async (config) => {
    if (!canvasEditor) return;

    if (!canExport(user?.exportsThisMonth || 0)) {
      setRestrictedTool("export");
      setShowUpgradeModal(true);
      return;
    }

    setIsExporting(true);
    setExportFormat(config.format);

    try {
      const dataURL = canvasEditor.toDataURL({
        format: config.format.toLowerCase(),
        quality: config.quality,
      });

      const link = document.createElement("a");
      link.download = `${project.title}.${config.extension}`;
      link.href = dataURL;
      link.click();

      toast.success("Export complete");
    } catch {
      toast.error("Export failed");
    } finally {
      setIsExporting(false);
      setExportFormat(null);
    }
  };

  const canUndo = undoStack.length > 1;
  const canRedo = redoStack.length > 0;

  return (
    <>
      <div className="border-b px-6 py-3">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            All Projects
          </Button>

          <h1 className="font-extrabold capitalize">{project.title}</h1>

          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={handleResetToOriginal}>
              <RefreshCcw className="h-4 w-4" />
              Reset
            </Button>

            <Button onClick={handleManualSave} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="animate-spin h-4 w-4" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <Download className="h-4 w-4" />
                  Export
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                {EXPORT_FORMATS.map((config, i) => (
                  <DropdownMenuItem
                    key={i}
                    onClick={() => handleExport(config)}
                  >
                    <FileImage className="h-4 w-4 mr-2" />
                    {config.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex gap-2">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;

            return (
              <Button
                key={tool.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => onToolChange(tool.id)}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tool.label}
              </Button>
            );
          })}
        </div>

        <div className="flex gap-2 mt-3">
          <Button onClick={handleUndo} disabled={!canUndo}>
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button onClick={handleRedo} disabled={!canRedo}>
            <RotateCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        restrictedTool={restrictedTool}
      />
    </>
  );
}
