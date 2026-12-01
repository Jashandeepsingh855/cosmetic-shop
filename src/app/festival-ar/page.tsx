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
    <div className="w-full bg-surface py-6 md:py-10 space-y-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 space-y-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[11px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-primary font-bold">Riddhi Siddhi Live AR Shade Mirror</span>
        </div>

        {/* 1. Festive Promo Strip */}
        <div className="rounded-2xl bg-primary-container text-on-primary py-3 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold uppercase tracking-wider">
              Counter Promo
            </span>
            <span className="text-[13px] font-medium text-white/95">
              Save up to 35% below MRP + extra Festive Discount with code
            </span>
            <div className="flex items-center bg-primary rounded-full px-2.5 py-0.5 border border-white/20 gap-2">
              <span className="font-mono text-secondary-fixed font-bold text-[13px] tracking-wider">
                FESTIVE25
              </span>
              <button
                onClick={handleCopyCode}
                className="px-2 py-0.5 rounded-full bg-white text-primary text-[10px] font-bold hover:bg-white/90 transition-colors"
              >
                {copiedCode ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          <div className="text-[11px] text-secondary-fixed hidden md:block font-semibold">
            Ready at Station Road Mirror Desk #1 in 15 mins
          </div>
        </div>

        {/* 2. Live Shade AR Try-On Studio */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block">
                Virtual Counter Mirror
              </span>
              <h1 className="font-headline-lg text-[26px] sm:text-[34px] font-medium text-primary tracking-tight leading-tight">
                Live AR Shade Try-On Studio
              </h1>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant max-w-xl">
                Test lipsticks, cheek tints, and smudge-proof kajal live on your front camera or uploaded photo before picking up at our counter.
              </p>
            </div>

            {/* Split / Full view toggle */}
            <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-full border border-surface-container-high/60 self-start sm:self-auto shrink-0">
              <button
                onClick={() => setViewMode("split")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                  viewMode === "split" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Split View
              </button>
              <button
                onClick={() => setViewMode("full")}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                  viewMode === "full" ? "bg-primary text-on-primary shadow-xs" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Full Applied
              </button>
            </div>
          </div>

          {/* Interactive AR Viewport & Control Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Viewport Frame */}
            <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xs border border-surface-container-high/80 relative flex flex-col">
              {/* Camera / Source Control Bar */}
              <div className="p-3 bg-surface-container-low border-b border-surface-container-high/60 flex flex-wrap items-center justify-between gap-2.5 z-30">
                <div className="flex items-center gap-2">
                  {!isCameraActive ? (
                    <button
                      onClick={startCamera}
                      className="px-3.5 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-bold hover:bg-primary-container transition-all flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">videocam</span>
                      <span>Start Live Camera</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopCamera}
                      className="px-3.5 py-1.5 rounded-full bg-rose-700 text-white text-[11px] font-bold hover:bg-rose-800 transition-all flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-[16px]">videocam_off</span>
                      <span>Stop Camera</span>
                    </button>
                  )}

                  <label className="px-3 py-1.5 rounded-full bg-surface-container text-primary text-[11px] font-semibold hover:bg-surface-container-high cursor-pointer transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">upload</span>
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>

                  {sourceMode !== "sample" && (
                    <button
                      onClick={useSampleModel}
                      className="px-3 py-1.5 rounded-full border border-surface-container-high text-on-surface-variant text-[11px] font-semibold hover:bg-surface-container transition-colors"
                    >
                      Model Photo
                    </button>
                  )}
                </div>

                {/* Status Indicator */}
                <div className="flex items-center gap-2 text-[11px]">
                  {isCameraActive ? (
                    <span className="flex items-center gap-1.5 text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                      <span>{faceDetected ? "Live Face Mesh Active" : "Live Camera (Mirror)"}</span>
                    </span>
                  ) : sourceMode === "upload" ? (
                    <span className="text-primary font-semibold bg-surface-container px-2 py-0.5 rounded-full">
                      Custom Selfie
                    </span>
                  ) : (
                    <span className="text-on-surface-variant font-medium">
                      {isModelLoading ? "AI Loading..." : "Sample Portrait"}
                    </span>
                  )}

                  <button
                    onClick={() => {
                      setViewMode("split");
                      setSliderPercent(100);
                    }}
                    className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-primary text-[10px] font-bold hover:bg-white border border-surface-container-high/60 shadow-xs"
                  >
                    Reset Bare
                  </button>
                </div>
              </div>

              {/* Error Banner if Camera Fails */}
              {cameraError && (
                <div className="p-3 bg-amber-50 border-b border-amber-200 text-amber-900 text-[12px] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-amber-700">warning</span>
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
                className="relative w-full aspect-[4/3] md:aspect-[16/10] max-h-[290px] sm:max-h-[330px] lg:max-h-[350px] overflow-hidden select-none bg-black cursor-ew-resize"
              >
                {/* Hidden video element feeding canvas */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  style={{ display: "none", transform: "scaleX(-1)" }}
                />

                {/* Main Dynamic Canvas */}
                <canvas
                  ref={canvasRef}
                  className="w-full h-full object-contain bg-[#1a1c1b]"
                />

                {/* Vertical Divider Slider Handle */}
                {viewMode === "split" && (
                  <div
                    className="absolute top-0 bottom-0 z-20 flex items-center justify-center cursor-ew-resize pointer-events-none"
                    style={{ left: `${sliderPercent}%` }}
                  >
                    <div className="w-0.5 h-full bg-white shadow-md" />
                    <div className="absolute w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center text-primary border border-surface-container-high">
                      <span className="material-symbols-outlined text-[15px]">swap_horiz</span>
                    </div>
                  </div>
                )}

                {/* Dynamic Labels */}
                {viewMode === "split" && (
                  <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold">
                      Bare Natural
                    </span>
                  </div>
                )}
                <div className="absolute bottom-3 right-3 z-20 pointer-events-none">
                  <span className="px-2.5 py-0.5 rounded-md bg-primary/90 backdrop-blur-md text-white text-[10px] font-semibold">
                    {activeShade.name} • {activeCategory.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Shade Selector & Opacity Controls */}
            <div className="lg:col-span-4 bg-surface-container-low p-3.5 sm:p-4 rounded-xl border border-surface-container-high/60 space-y-3">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCategoryChange("lip")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "lip" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Lip Tint
                </button>
                <button
                  onClick={() => handleCategoryChange("blush")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "blush" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Cheek Dew
                </button>
                <button
                  onClick={() => handleCategoryChange("kajal")}
                  className={`flex-1 py-1 rounded-full text-[11px] font-bold transition-all ${
                    activeCategory === "kajal" ? "bg-primary text-on-primary shadow-xs" : "bg-surface-container-lowest text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Kajal
                </button>
              </div>

              {/* Swatch Buttons */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  Select Botanical Pigment
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {CATEGORY_SWATCHES[activeCategory].map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setActiveShade(swatch)}
                      className={`p-1.5 rounded-lg border text-left transition-all flex items-center gap-1.5 ${
                        activeShade.name === swatch.name
                          ? "border-primary bg-surface-container-lowest shadow-xs ring-1 ring-primary/20"
                          : "border-surface-container-high bg-surface-container-lowest/60 hover:bg-surface-container-lowest"
                      }`}
                    >
                      <div
                        className="w-3.5 h-3.5 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-[10px] sm:text-[11px] text-primary truncate">{swatch.name}</div>
                        <div className="text-[9px] text-on-surface-variant">₹{swatch.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Opacity / Intensity Slider */}
              <div className="p-2.5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-primary">Coverage & Intensity</span>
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
                <div className="flex justify-between text-[9px] text-on-surface-variant">
                  <span>Soft Feathered</span>
                  <span>Vivid Mineral</span>
                </div>
              </div>

              {/* Active Shade Summary Card */}
              <div className="p-2.5 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-0.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary text-[12px]">{activeShade.name}</h4>
                  <span className="font-bold text-primary text-[13px]">₹{activeShade.price}</span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-on-surface-variant leading-relaxed line-clamp-1">{activeShade.desc}</p>
              </div>

              {/* Add Look to Bag */}
              <button
                onClick={handleAddLookToBag}
                className="w-full py-2 px-4 rounded-full bg-primary text-on-primary font-bold text-[12px] hover:bg-primary-container transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                <span>Add Look to Bag • ₹{activeShade.price}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Limited Edition Gift Hampers */}
        <section className="space-y-4 pt-6 border-t border-outline-variant/30">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest block">
              Counter Festive &amp; Bridal Hampers
            </span>
            <h2 className="font-headline-md text-[22px] sm:text-[26px] font-medium text-primary tracking-tight">
              Curated Everyday &amp; Festive Combos
            </h2>
            <p className="text-[12px] sm:text-[13px] text-on-surface-variant">
              Genuine distributor-sealed cosmetic bundles packed fresh at Station Road counter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 space-y-2.5 hover-lift">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-9bacf8635e.jpg" alt="Bridal Beauty Hamper" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Festive Bridal Glow Gift Basket</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Lip Shades + Compact + Serum + Micellar Duo</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25">
                <span className="font-bold text-[15px] text-primary">₹1,899</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "festive-bridal-basket",
                      name: "Festive Bridal Glow Gift Basket",
                      size: "Curated Counter Gift Kit",
                      price: 1899,
                      image: "/images/riddhi-9bacf8635e.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-bold hover:bg-primary shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 space-y-2.5 hover-lift">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-f13e5a8593.jpg" alt="Lip Shade Trio" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Matte Lipstick &amp; Liner Trio</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Ruler + Pioneer + Swiss Beauty Cherry Liner</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25">
                <span className="font-bold text-[15px] text-primary">₹1,099</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "matte-lipstick-trio",
                      name: "Matte Lipstick & Liner Trio",
                      size: "Counter Value Set",
                      price: 1099,
                      image: "/images/riddhi-f13e5a8593.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-bold hover:bg-primary shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 space-y-2.5 hover-lift">
              <div className="aspect-[16/10] max-h-[160px] rounded-xl overflow-hidden bg-surface-container-low">
                <img src="/images/riddhi-f7f1548118.jpg" alt="15-Min Express Essentials" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-[14px] font-bold text-primary">Daily Routine Express Bag</h3>
                <p className="text-[11px] text-on-surface-variant line-clamp-1 leading-snug">Pond&apos;s Gel + Eyeconic Kajal + Garnier Cleanser</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25">
                <span className="font-bold text-[15px] text-primary">₹649</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "daily-express-bag",
                      name: "Daily Routine Express Bag",
                      size: "15-Min Pickup Combo",
                      price: 649,
                      image: "/images/riddhi-f7f1548118.jpg",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[11px] font-bold hover:bg-primary shadow-xs"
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
