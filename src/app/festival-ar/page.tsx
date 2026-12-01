"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

type Shade = {
  name: string;
  hex: string;
  desc: string;
  price: number;
};

const CATEGORY_SWATCHES: Record<"lip" | "blush" | "kajal", Shade[]> = {
  lip: [
    { name: "#80 Ruler (Berry Mauve)", hex: "#8c3b4f", desc: "Maybelline SuperStay Matte Ink • 16HR Transferproof • Shelf A-2", price: 549 },
    { name: "#130 Self-Starter (Terracotta)", hex: "#b55d49", desc: "Maybelline SuperStay Matte Ink • Warm Terracotta Peach", price: 549 },
    { name: "#65 Seductress (Rosy Nude)", hex: "#a46b60", desc: "Maybelline SuperStay Matte Ink • Everyday Rosy Nude", price: 549 },
    { name: "#20 Pioneer (Classic Red)", hex: "#9d1c24", desc: "Maybelline SuperStay Matte Ink • True Classic Crimson", price: 549 },
  ],
  blush: [
    { name: "01 Coral Peach Tint", hex: "#E08A56", desc: "Soft Luminous Peach Cheek & Lip Stain • Shelf B-1", price: 399 },
    { name: "02 RoseFlush Dew", hex: "#C7526D", desc: "Everyday Rosy Natural Flush • Sanitized Tester Ready", price: 449 },
    { name: "03 Sugar Wine Glow", hex: "#9E3C50", desc: "Bold Plum Berry Cheek Tint • Longwear Matte", price: 399 },
    { name: "04 Warm Caramel Glow", hex: "#D67738", desc: "Sunlit Warm Bronzing Dew • Shelf B-2", price: 499 },
  ],
  kajal: [
    { name: "Lakmé Eyeconic Deep Black", hex: "#1C1C1E", desc: "24hr Smudge-Proof Waterproof Kajal Twin Pack • Shelf A-4", price: 280 },
    { name: "Classic Brown Kohl", hex: "#3A2E2B", desc: "Soft Everyday Espresso Eye Definer", price: 299 },
    { name: "Midnight Indigo Liner", hex: "#202A3E", desc: "Rich Deep Navy Waterproof Stroke", price: 325 },
    { name: "Smoked Copper Gel", hex: "#5C3829", desc: "Festive Shimmer Bronze Eye Pencil", price: 349 },
  ],
};

// MediaPipe FaceMesh Landmark Indices for facial regions
const LIP_OUTLINE_LANDMARKS = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146, 61];
const LEFT_EYE_LOWER = [33, 7, 163, 144, 145, 153, 154, 155, 133];
const RIGHT_EYE_LOWER = [362, 382, 381, 380, 374, 373, 390, 249, 263];

export default function FestivalARPage() {
  const { addToCart } = useCart();
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"lip" | "blush" | "kajal">("lip");
  const [sliderPercent, setSliderPercent] = useState(50);
  const [viewMode, setViewMode] = useState<"split" | "full">("split");
  const [activeShade, setActiveShade] = useState<Shade>(CATEGORY_SWATCHES.lip[1]);
  const [opacity, setOpacity] = useState(0.65);

  // Source Mode: "camera" (live stream), "upload" (user photo), "sample" (default model)
  const [sourceMode, setSourceMode] = useState<"sample" | "camera" | "upload">("sample");
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const faceDetectedRef = useRef(false);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameId = useRef<number | null>(null);
  const faceLandmarkerRef = useRef<any>(null);
  const isDragging = useRef(false);
  const sampleImageRef = useRef<HTMLImageElement | null>(null);
  const uploadedImageRef = useRef<HTMLImageElement | null>(null);

  // Switch category updates default active shade
  const handleCategoryChange = (category: "lip" | "blush" | "kajal") => {
    setActiveCategory(category);
    setActiveShade(CATEGORY_SWATCHES[category][0]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText("FESTIVE25").then(() => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    });
  };

  // Slider Mouse & Touch Handlers
  const handleSliderMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPercent(percent);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    handleSliderMove(e.clientX);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleSliderMove(e.clientX);
  }, [handleSliderMove]);

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  }, [handleSliderMove]);

  // Load sample model image
  useEffect(() => {
    const img = new Image();
    img.src = "/images/botanical-64014c5f38.jpg";
    img.crossOrigin = "anonymous";
    img.onload = () => {
      sampleImageRef.current = img;
    };
  }, []);

  // Initialize MediaPipe FaceLandmarker dynamically (Client-side only)
  useEffect(() => {
    let isMounted = true;
    const initLandmarker = async () => {
      if (typeof window === "undefined") return;
      try {
        setIsModelLoading(true);
        const { FilesetResolver, FaceLandmarker } = await import("@mediapipe/tasks-vision");
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );
        if (!isMounted) return;

        const landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
        });

        if (isMounted) {
          faceLandmarkerRef.current = landmarker;
          setIsModelLoading(false);
        }
      } catch (err) {
        // Fallback procedural canvas blend handles this smoothly
        console.warn("FaceLandmarker not initialized, using procedural facial region fallback:", err);
        if (isMounted) setIsModelLoading(false);
      }
    };

    initLandmarker();

    return () => {
      isMounted = false;
      if (faceLandmarkerRef.current) {
        try {
          faceLandmarkerRef.current.close();
        } catch (_) {}
      }
    };
  }, []);

  // Live Front Camera Stream Management
  const startCamera = async () => {
    setCameraError(null);
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraError("Camera access is not supported by your browser. Please try uploading a photo.");
      return;
    }
    if (!window.isSecureContext) {
      setCameraError("Live camera access requires a secure connection (HTTPS or localhost).");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        const playStream = () => {
          videoRef.current?.play().then(() => {
            setIsCameraActive(true);
            setSourceMode("camera");
          }).catch((err) => {
            console.error("Video play error:", err);
          });
        };
        videoRef.current.onloadedmetadata = playStream;
        if (videoRef.current.readyState >= 1) {
          playStream();
        }
      }
    } catch (err: any) {
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setCameraError("Camera access denied. Please allow camera permissions in your browser or upload a selfie below.");
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        setCameraError("No front camera found on this device. You can test shades by uploading a selfie photo below.");
      } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
        setCameraError("Your camera is currently in use by another application. Please close it and retry.");
      } else {
        setCameraError(`Camera error: ${err.message || "Unable to access video stream"}. Try uploading a photo instead.`);
      }
      setIsCameraActive(false);
      setSourceMode("sample");
    }
  };

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    if (sourceMode === "camera") {
      setSourceMode("sample");
    }
  }, [sourceMode]);

  // Clean up media tracks on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [stopCamera]);

  // Handle Selfie / Photo Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    stopCamera();
    setCameraError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result as string;
      img.onload = () => {
        uploadedImageRef.current = img;
        setSourceMode("upload");
      };
    };
    reader.readAsDataURL(file);
  };

  const useSampleModel = () => {
    stopCamera();
    setSourceMode("sample");
    setCameraError(null);
  };

  // Real-time Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let running = true;

    const renderFrame = () => {
      if (!running) return;

      const isVideo = sourceMode === "camera" && videoRef.current && videoRef.current.readyState >= 2;
      const isUpload = sourceMode === "upload" && uploadedImageRef.current;
      const isSample = sourceMode === "sample" && sampleImageRef.current;

      let sourceWidth = 1280;
      let sourceHeight = 720;

      if (isVideo && videoRef.current) {
        sourceWidth = videoRef.current.videoWidth || 1280;
        sourceHeight = videoRef.current.videoHeight || 720;
      } else if (isUpload && uploadedImageRef.current) {
        sourceWidth = uploadedImageRef.current.naturalWidth || 800;
        sourceHeight = uploadedImageRef.current.naturalHeight || 600;
      } else if (isSample && sampleImageRef.current) {
        sourceWidth = sampleImageRef.current.naturalWidth || 800;
        sourceHeight = sampleImageRef.current.naturalHeight || 600;
      }

      // Sync canvas internal resolution
      if (canvas.width !== sourceWidth || canvas.height !== sourceHeight) {
        canvas.width = sourceWidth;
        canvas.height = sourceHeight;
      }

      const w = canvas.width;
      const h = canvas.height;

      // 1. Draw base frame
      ctx.clearRect(0, 0, w, h);
      if (isVideo && videoRef.current) {
        // Mirrored selfie view for live camera
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, -w, 0, w, h);
        ctx.restore();
      } else if (isUpload && uploadedImageRef.current) {
        ctx.drawImage(uploadedImageRef.current, 0, 0, w, h);
      } else if (sampleImageRef.current) {
        ctx.drawImage(sampleImageRef.current, 0, 0, w, h);
      }

      // 2. Face landmark detection or fallback
      let landmarks: any[] | null = null;
      if (faceLandmarkerRef.current && isVideo && videoRef.current) {
        try {
          const results = faceLandmarkerRef.current.detectForVideo(videoRef.current, performance.now());
          const hasFace = !!(results?.faceLandmarks?.length > 0);
          if (faceDetectedRef.current !== hasFace) {
            faceDetectedRef.current = hasFace;
            setFaceDetected(hasFace);
          }
          if (hasFace) {
            landmarks = results.faceLandmarks[0];
          }
        } catch (_) {
          if (faceDetectedRef.current) {
            faceDetectedRef.current = false;
            setFaceDetected(false);
          }
        }
      }

      // 3. Render shade overlay (Split vs Full)
      const splitX = viewMode === "full" ? 0 : w * (sliderPercent / 100);

      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();

      const hex = activeShade.hex;

      if (landmarks && isVideo) {
        // --- Precision Landmark Overlays (Mirrored horizontal coords) ---
        if (activeCategory === "lip") {
          ctx.save();
          ctx.beginPath();
          LIP_OUTLINE_LANDMARKS.forEach((idx, i) => {
            const lm = landmarks[idx];
            // Mirrored X for user-facing camera
            const lx = (1 - lm.x) * w;
            const ly = lm.y * h;
            if (i === 0) ctx.moveTo(lx, ly);
            else ctx.lineTo(lx, ly);
          });
          ctx.closePath();
          ctx.fillStyle = hex;
          ctx.globalAlpha = opacity * 0.75;
          ctx.globalCompositeOperation = "color";
          ctx.fill();

          // Second feathered multiply pass for depth
          ctx.globalAlpha = opacity * 0.45;
          ctx.globalCompositeOperation = "multiply";
          ctx.fill();
          ctx.restore();
        } else if (activeCategory === "blush") {
          // Cheeks (landmarks 116 left, 345 right)
          const leftCheek = landmarks[116];
          const rightCheek = landmarks[345];
          if (leftCheek && rightCheek) {
            const radius = w * 0.08;
            [leftCheek, rightCheek].forEach((cheek) => {
              const cx = (1 - cheek.x) * w;
              const cy = cheek.y * h;
              const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius);
              grad.addColorStop(0, hex);
              grad.addColorStop(1, "transparent");

              ctx.save();
              ctx.globalAlpha = opacity * 0.55;
              ctx.globalCompositeOperation = "color";
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(cx, cy, radius, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            });
          }
        } else if (activeCategory === "kajal") {
          // Lash line kajal stroke
          ctx.save();
          ctx.strokeStyle = hex;
          ctx.lineWidth = Math.max(3, w * 0.005);
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.globalAlpha = opacity * 0.85;

          [LEFT_EYE_LOWER, RIGHT_EYE_LOWER].forEach((eyeList) => {
            ctx.beginPath();
            eyeList.forEach((idx, i) => {
              const lm = landmarks[idx];
              const ex = (1 - lm.x) * w;
              const ey = lm.y * h;
              if (i === 0) ctx.moveTo(ex, ey);
              else ctx.lineTo(ex, ey);
            });
            ctx.stroke();
          });
          ctx.restore();
        }
      } else {
        // --- Clean Procedural Fallback (Calibrated for portrait sample / pre-mesh frames) ---
        ctx.save();
        const faceCenterX = isSample ? w * 0.485 : w * 0.5;
        const faceCenterY = isSample ? h * 0.46 : h * 0.48;

        if (activeCategory === "lip") {
          // Natural mouth zone oval
          const lipX = faceCenterX;
          const lipY = isSample ? h * 0.615 : faceCenterY + h * 0.16;
          const lipRadX = isSample ? w * 0.068 : w * 0.09;
          const lipRadY = isSample ? h * 0.048 : h * 0.04;

          const grad = ctx.createRadialGradient(lipX, lipY, 2, lipX, lipY, lipRadX);
          grad.addColorStop(0, hex);
          grad.addColorStop(0.7, hex);
          grad.addColorStop(1, "transparent");

          ctx.globalAlpha = opacity * 0.72;
          ctx.globalCompositeOperation = "color";
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(lipX, lipY, lipRadX, lipRadY, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeCategory === "blush") {
          // Both cheekbones
          const cheekY = isSample ? h * 0.49 : faceCenterY + h * 0.02;
          const radius = w * 0.085;
          [faceCenterX - w * 0.1, faceCenterX + w * 0.1].forEach((cx) => {
            const grad = ctx.createRadialGradient(cx, cheekY, 2, cx, cheekY, radius);
            grad.addColorStop(0, hex);
            grad.addColorStop(1, "transparent");

            ctx.globalAlpha = opacity * 0.5;
            ctx.globalCompositeOperation = "color";
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cheekY, radius, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (activeCategory === "kajal") {
          // Eyes waterline arcs
          const eyeY = isSample ? h * 0.34 : faceCenterY - h * 0.06;
          ctx.strokeStyle = hex;
          ctx.lineWidth = 3.5;
          ctx.lineCap = "round";
          ctx.globalAlpha = opacity * 0.85;

          [faceCenterX - w * 0.075, faceCenterX + w * 0.075].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY, w * 0.035, 0.2 * Math.PI, 0.8 * Math.PI);
            ctx.stroke();
          });
        }

        ctx.restore();
      }

      ctx.restore(); // Restore clip

      animFrameId.current = requestAnimationFrame(renderFrame);
    };

    animFrameId.current = requestAnimationFrame(renderFrame);

    return () => {
      running = false;
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [sourceMode, activeCategory, activeShade, viewMode, sliderPercent, opacity]);

  const handleAddLookToBag = () => {
    addToCart({
      id: `shade-${activeShade.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name: `${activeShade.name}`,
      size: `15-Min Counter Pickup • ${activeCategory.toUpperCase()} Shade`,
      price: activeShade.price,
      originalPrice: activeShade.price + 120,
      image: "/images/riddhi-8c25fd1c1f.jpg",
      quantity: 1,
    });
  };

  return (
    <div className="w-full bg-surface pt-4 pb-20">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 1. Compact Header & Breadcrumb */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-on-surface-variant">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-on-surface font-medium">Live AR Shade Mirror</span>
            </nav>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed/60 hover:bg-secondary-fixed text-on-secondary-fixed border border-secondary/20 text-[11px] font-semibold transition-colors"
            >
              <span>Festive Offer: Code</span>
              <span className="font-mono font-bold">FESTIVE25</span>
              <span className="text-[10px] opacity-80">• {copiedCode ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <h1 className="font-display text-2xl sm:text-[30px] font-bold text-primary tracking-tight leading-tight">
                Live AR Shade Try-On Studio
              </h1>
              <p className="text-[13px] text-on-surface-variant max-w-xl leading-snug">
                Preview lipsticks, cheek tints, and smudge-proof kajal on your camera or photo before picking up at our counter.
              </p>
            </div>

            {/* Split / Full View Toggle */}
            <div className="flex items-center gap-1 bg-surface-container-lowest p-1 rounded-full border border-outline-variant/25 self-start sm:self-auto shrink-0 shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode("split")}
                className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === "split" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Split View
              </button>
              <button
                type="button"
                onClick={() => setViewMode("full")}
                className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === "full" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Full Applied
              </button>
            </div>
          </div>

          {/* Interactive AR Viewport & Control Layout (Equal-Height Balanced Columns) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-stretch">
            {/* Left Viewport Frame (Full-Bleed Warm Framing, Zero Black Sidebars) */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/25 flex flex-col">
              {/* Camera / Source Control Bar */}
              <div className="px-3.5 py-2.5 bg-surface-container-low/70 border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-2 z-30">
                <div className="flex items-center gap-2">
                  {!isCameraActive ? (
                    <button
                      type="button"
                      onClick={startCamera}
                      className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-semibold hover:bg-primary-container transition-all flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[15px]">videocam</span>
                      <span>Start Live Camera</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="px-3.5 py-1.5 rounded-full bg-rose-700 text-white text-[11px] font-semibold hover:bg-rose-800 transition-all flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[15px]">videocam_off</span>
                      <span>Stop Camera</span>
                    </button>
                  )}

                  <label className="px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface text-[11px] font-semibold hover:bg-surface-container cursor-pointer transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">upload</span>
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>

                  {sourceMode !== "sample" && (
                    <button
                      type="button"
                      onClick={useSampleModel}
                      className="px-3 py-1.5 rounded-full border border-outline-variant/30 text-on-surface-variant text-[11px] font-semibold hover:bg-surface-container transition-colors"
                    >
                      Model Photo
                    </button>
                  )}
                </div>

                {/* Status & Reset */}
                <div className="flex items-center gap-2 text-[11px]">
                  {isCameraActive ? (
                    <span className="flex items-center gap-1.5 text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                      <span>{faceDetected ? "Face Mesh Live" : "Mirror Active"}</span>
                    </span>
                  ) : sourceMode === "upload" ? (
                    <span className="text-primary font-semibold bg-surface-container px-2.5 py-0.5 rounded-full">
                      Uploaded Photo
                    </span>
                  ) : (
                    <span className="text-on-surface-variant font-medium">
                      {isModelLoading ? "Loading AR..." : "Sample Portrait"}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("split");
                      setSliderPercent(100);
                    }}
                    className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-primary text-[11px] font-semibold hover:bg-white border border-outline-variant/30"
                  >
                    Reset Bare
                  </button>
                </div>
              </div>

              {/* Error Banner if Camera Fails */}
              {cameraError && (
                <div className="px-3.5 py-2.5 bg-amber-50 border-b border-amber-200 text-amber-900 text-[12px] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[17px] text-amber-700">warning</span>
                    <span>{cameraError}</span>
                  </div>
                  <label className="px-3 py-1 bg-amber-800 text-white rounded-full text-[10px] font-bold cursor-pointer shrink-0 hover:bg-amber-900">
                    Upload Selfie
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                </div>
              )}

              {/* Viewport Canvas Container */}
              <div
                ref={containerRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchStart={handleTouchMove}
                onTouchMove={handleTouchMove}
                className="relative flex-1 min-h-[300px] sm:min-h-[340px] max-h-[390px] overflow-hidden select-none bg-surface-container-low cursor-ew-resize"
              >
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  style={{ display: "none", transform: "scaleX(-1)" }}
                />

                <canvas
                  ref={canvasRef}
                  className="w-full h-full object-cover object-[50%_20%]"
                />

                {viewMode === "split" && (
                  <div
                    className="absolute top-0 bottom-0 z-20 flex items-center justify-center cursor-ew-resize pointer-events-none"
                    style={{ left: `${sliderPercent}%` }}
                  >
                    <div className="w-0.5 h-full bg-white shadow-md" />
                    <div className="absolute w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center text-primary border border-outline-variant/30">
                      <span className="material-symbols-outlined text-[15px]">swap_horiz</span>
                    </div>
                  </div>
                )}

                {viewMode === "split" && (
                  <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold">
                      Bare Natural
                    </span>
                  </div>
                )}
                <div className="absolute bottom-3 right-3 z-20 pointer-events-none">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/90 backdrop-blur-md text-white text-[10px] font-semibold">
                    {activeShade.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Shade Selector & Controls (Clean, Uncrowded, Zero Truncation) */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-4 sm:p-5 rounded-2xl border border-outline-variant/25 shadow-sm flex flex-col justify-between gap-3.5">
              <div className="space-y-3.5">
                {/* Category Tabs */}
                <div className="grid grid-cols-3 gap-1.5 bg-surface-container-low p-1 rounded-full border border-outline-variant/20">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("lip")}
                    className={`py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                      activeCategory === "lip" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    Lip Tint
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("blush")}
                    className={`py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                      activeCategory === "blush" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    Cheek Dew
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("kajal")}
                    className={`py-1.5 rounded-full text-[11px] font-semibold transition-all ${
                      activeCategory === "kajal" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    Kajal
                  </button>
                </div>

                {/* Swatch Grid */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold uppercase tracking-wider text-secondary">Select Shade</span>
                    <span className="text-on-surface-variant">Tested at Desk #1</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORY_SWATCHES[activeCategory].map((swatch) => {
                      const [mainLabel, subLabel] = swatch.name.split(" (");
                      const cleanSub = subLabel ? subLabel.replace(")", "") : null;
                      const isSelected = activeShade.name === swatch.name;

                      return (
                        <button
                          key={swatch.name}
                          type="button"
                          onClick={() => setActiveShade(swatch)}
                          className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                            isSelected
                              ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                              : "border-outline-variant/30 bg-surface-container-lowest hover:border-outline-variant/70"
                          }`}
                        >
                          <div
                            className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold text-[11px] text-on-surface truncate leading-tight">
                              {mainLabel}
                            </div>
                            <div className="text-[10px] text-on-surface-variant truncate leading-tight">
                              {cleanSub ? `${cleanSub} • ₹${swatch.price}` : `₹${swatch.price}`}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Coverage & Intensity Slider */}
                <div className="p-3 bg-surface-container-low/70 rounded-xl border border-outline-variant/20 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-on-surface">Shade Intensity</span>
                    <span className="font-mono font-bold text-secondary">{Math.round(opacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="1.0"
                    step="0.05"
                    value={opacity}
                    onChange={(e) => setOpacity(parseFloat(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-surface-container rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-on-surface-variant">
                    <span>Sheer Coat</span>
                    <span>Full Matte Pigment</span>
                  </div>
                </div>
              </div>

              {/* Clean Active Selection Note + Aligned CTA Row */}
              <div className="space-y-2.5 pt-2 border-t border-outline-variant/20">
                <p className="text-[11px] text-on-surface-variant truncate">
                  <span className="font-semibold text-on-surface">{activeShade.name}:</span> {activeShade.desc}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleAddLookToBag}
                    className="h-10 px-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                    <span>Add Look • ₹{activeShade.price}</span>
                  </button>

                  <a
                    href={`https://wa.me/919876543210?text=${encodeURIComponent(
                      `Hi Riddhi Siddhi Cosmetics, I tried ${activeShade.name} on your AR Mirror (₹${activeShade.price}) and want to reserve/order it!`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 px-3 rounded-full bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed border border-secondary/25 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[15px] text-secondary">chat</span>
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Curated Counter Combos */}
        <section className="space-y-4 pt-6 border-t border-outline-variant/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold text-secondary uppercase tracking-widest block">
                Station Road Counter Combos
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-primary tracking-tight mt-0.5">
                Curated Everyday &amp; Festive Combos
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-xs font-semibold text-primary hover:text-secondary transition-colors inline-flex items-center gap-1"
            >
              <span>Browse Full Store</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/25 space-y-2.5 shadow-xs">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-9bacf8635e.jpg" alt="Bridal Beauty Hamper" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Festive Bridal Glow Gift Basket</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Lip Shades + Compact + Serum + Micellar Duo</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                <span className="font-bold text-[15px] text-primary">₹1,899</span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: "festive-bridal-basket",
                      name: "Festive Bridal Glow Gift Basket",
                      size: "Curated Counter Gift Kit",
                      price: 1899,
                      image: "/images/riddhi-9bacf8635e.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold hover:bg-primary transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/25 space-y-2.5 shadow-xs">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-f13e5a8593.jpg" alt="Lip Shade Trio" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Matte Lipstick &amp; Liner Trio</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Ruler + Pioneer + Swiss Beauty Cherry Liner</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                <span className="font-bold text-[15px] text-primary">₹1,099</span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: "matte-lipstick-trio",
                      name: "Matte Lipstick & Liner Trio",
                      size: "Counter Value Set",
                      price: 1099,
                      image: "/images/riddhi-f13e5a8593.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold hover:bg-primary transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/25 space-y-2.5 shadow-xs">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-f7f1548118.jpg" alt="15-Min Express Essentials" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Daily Routine Express Bag</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Pond&apos;s Gel + Eyeconic Kajal + Garnier Cleanser</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                <span className="font-bold text-[15px] text-primary">₹649</span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: "daily-express-bag",
                      name: "Daily Routine Express Bag",
                      size: "15-Min Pickup Combo",
                      price: 649,
                      image: "/images/riddhi-f7f1548118.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold hover:bg-primary transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
