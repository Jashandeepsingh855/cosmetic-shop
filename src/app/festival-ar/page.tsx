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
    { name: "01 Gulab Petal", hex: "#BE3455", desc: "Fresh Wild Rose & Manjistha Root Extract", price: 599 },
    { name: "02 Saffron Terracotta", hex: "#C85A32", desc: "Organic Beetroot, Saffron & Rosehip Extract", price: 599 },
    { name: "03 Raw Beetroot", hex: "#8A2232", desc: "Deep Ruby Bio-Stain with Cold-Pressed Castor Oil", price: 599 },
    { name: "04 Wild Plum Dew", hex: "#6B1D2F", desc: "Himalayan Wild Plum & Black Grape Antioxidants", price: 649 },
  ],
  blush: [
    { name: "01 Saffron Glow", hex: "#E08A56", desc: "Crushed Saffron & Marigold Petal Radiance", price: 649 },
    { name: "02 Kashmiri Rose", hex: "#C7526D", desc: "Steam-Distilled Damascena Rose Dew", price: 649 },
    { name: "03 Spiced Berry", hex: "#9E3C50", desc: "Wild Jamun & Pomegranate Bio-Flavonoids", price: 699 },
    { name: "04 Sunlit Amber", hex: "#D67738", desc: "Turmeric Root & Warm Mica Shimmer", price: 649 },
  ],
  kajal: [
    { name: "01 Charcoal Kohl", hex: "#1C1C1E", desc: "Camphor & Castor Oil Soot Ayurvedic Kohl", price: 499 },
    { name: "02 Forest Teak", hex: "#3A2E2B", desc: "Black Walnut Husk & Triphala Pigment", price: 499 },
    { name: "03 Midnight Indigo", hex: "#202A3E", desc: "Fermented Indigofera Leaf Extract", price: 549 },
    { name: "04 Smoked Copper", hex: "#5C3829", desc: "Organic Copper Bhasma Mineral Line", price: 549 },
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
    img.src = "/images/botanical-b2be23eaa0.jpg";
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
        // --- Clean Procedural Fallback (Soft feathered facial zones) ---
        ctx.save();
        const faceCenterX = w * 0.5;
        const faceCenterY = h * 0.48;

        if (activeCategory === "lip") {
          // Natural mouth zone oval
          const lipX = faceCenterX;
          const lipY = faceCenterY + h * 0.16;
          const lipRadX = w * 0.09;
          const lipRadY = h * 0.04;

          const grad = ctx.createRadialGradient(lipX, lipY, 2, lipX, lipY, lipRadX);
          grad.addColorStop(0, hex);
          grad.addColorStop(0.7, hex);
          grad.addColorStop(1, "transparent");

          ctx.globalAlpha = opacity * 0.7;
          ctx.globalCompositeOperation = "color";
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(lipX, lipY, lipRadX, lipRadY, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeCategory === "blush") {
          // Both cheekbones
          const cheekY = faceCenterY + h * 0.02;
          const radius = w * 0.11;
          [faceCenterX - w * 0.16, faceCenterX + w * 0.16].forEach((cx) => {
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
          const eyeY = faceCenterY - h * 0.06;
          ctx.strokeStyle = hex;
          ctx.lineWidth = 3.5;
          ctx.lineCap = "round";
          ctx.globalAlpha = opacity * 0.85;

          [faceCenterX - w * 0.12, faceCenterX + w * 0.12].forEach((ex) => {
            ctx.beginPath();
            ctx.arc(ex, eyeY, w * 0.05, 0.2 * Math.PI, 0.8 * Math.PI);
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
      id: `shade-${activeShade.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: `Botanical Velvet Tint (${activeShade.name})`,
      size: `15ml Glass Pot • ${activeCategory.toUpperCase()} Formulation`,
      price: activeShade.price,
      originalPrice: 750,
      image: "/images/botanical-4b31360c59.jpg",
      quantity: 1,
    });
  };

  return (
    <div className="w-full bg-surface py-4 md:py-6 space-y-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center gap-2 text-secondary text-[11px] font-semibold uppercase tracking-wider">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-primary font-bold">Festive Ritual & Virtual Studio</span>
        </div>

        {/* 1. Festive Promo Strip */}
        <div className="rounded-xl bg-primary text-on-primary py-2.5 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-wider">
              Festive Offer
            </span>
            <span className="text-[13px] font-medium text-white/90">
              Get 25% off festive sets with code
            </span>
            <div className="flex items-center bg-black/25 rounded-full px-2.5 py-0.5 border border-white/20 gap-2">
              <span className="font-mono text-tertiary-fixed font-bold text-[13px] tracking-wider">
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

          <div className="text-[11px] text-white/80 hidden md:block">
            Complimentary Rose Quartz Gua Sha on orders &gt; ₹2,499
          </div>
        </div>

        {/* 2. Live Botanical Color Try-On Studio */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                Virtual Studio Mirror
              </span>
              <h1 className="text-[22px] sm:text-[28px] font-bold text-primary tracking-tight">
                Live Botanical Color Try-On
              </h1>
              <p className="text-[12px] sm:text-[13px] text-on-surface-variant max-w-xl">
                Experience cold-pressed organic mineral tints live on your face with your front camera or sample portrait.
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
                className="relative w-full aspect-[4/3] md:aspect-[16/10] max-h-[380px] lg:max-h-[420px] overflow-hidden select-none bg-black cursor-ew-resize"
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
                  className="w-full h-full object-cover"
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
            <div className="lg:col-span-4 bg-surface-container-low p-4 sm:p-5 rounded-2xl border border-surface-container-high/60 space-y-4">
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
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                  Select Botanical Pigment
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORY_SWATCHES[activeCategory].map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setActiveShade(swatch)}
                      className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                        activeShade.name === swatch.name
                          ? "border-primary bg-surface-container-lowest shadow-xs ring-1 ring-primary/20"
                          : "border-surface-container-high bg-surface-container-lowest/60 hover:bg-surface-container-lowest"
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-[11px] text-primary truncate">{swatch.name}</div>
                        <div className="text-[10px] text-on-surface-variant">₹{swatch.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Opacity / Intensity Slider */}
              <div className="p-3 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1.5">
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
              <div className="p-3 bg-surface-container-lowest rounded-xl border border-surface-container-high/60 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary text-[13px]">{activeShade.name}</h4>
                  <span className="font-bold text-primary text-[14px]">₹{activeShade.price}</span>
                </div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">{activeShade.desc}</p>
                <div className="text-[10px] text-emerald-800 font-bold flex items-center gap-1 pt-0.5">
                  <span className="material-symbols-outlined text-[12px]">check_circle</span>
                  <span>100% Edible Organic Pigment Base</span>
                </div>
              </div>

              {/* Add Look to Bag */}
              <button
                onClick={handleAddLookToBag}
                className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary font-bold text-[12px] hover:bg-primary-container transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                <span>Add Look to Bag • ₹{activeShade.price}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Limited Edition Gift Hampers */}
        <section className="space-y-6 pt-4 border-t border-surface-container">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="text-[11px] font-semibold text-secondary uppercase tracking-widest block">
              Heirloom Gift Boxes
            </span>
            <h2 className="text-[24px] sm:text-[30px] font-bold text-primary tracking-tight">
              Limited Edition Gift Hampers & Combo Boxes
            </h2>
            <p className="text-[13px] sm:text-[14px] text-on-surface-variant">
              Heirloom gift boxes crafted with recycled handmade paper and sealed with pure Vedic beeswax.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-3644534024.jpg" alt="Shubh Sandhya Hamper" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-primary">Shubh Sandhya Radiance Hamper</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">Wild Rose Serum + Kansa Massager + Terracotta Lip Tint</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹2,799</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "shubh-sandhya-hamper",
                      name: "Shubh Sandhya Radiance Hamper",
                      size: "Curated 3-Piece Festive Box",
                      price: 2799,
                      image: "/images/botanical-3644534024.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-bold hover:bg-primary-container shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-de1d47be1b.jpg" alt="Ubtan & Chandan Bridal Glow" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-primary">Ubtan & Chandan Bridal Glow Box</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">Kumkumadi 24K Taila + Mysore Sandalwood Ubtan + Rose Mist</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹3,450</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "bridal-glow-box",
                      name: "Ubtan & Chandan Bridal Glow Box",
                      size: "Heirloom 3-Piece Gold Edit",
                      price: 3450,
                      image: "/images/botanical-de1d47be1b.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-bold hover:bg-primary-container shadow-xs"
                >
                  Add to Bag
                </button>
              </div>
            </div>

            <div className="p-5 bg-surface-container-low rounded-2xl border border-surface-container-high/60 space-y-3 hover-lift">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high/30">
                <img src="/images/botanical-4b31360c59.jpg" alt="Vedic Color Triad" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-bold text-primary">Vedic Color Triad Palette</h3>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">3 Botanical Plant Tints (Gulab, Terracotta, Beetroot)</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-high/60">
                <span className="font-bold text-[17px] text-primary">₹1,850</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: "color-triad-palette",
                      name: "Vedic Color Triad Palette",
                      size: "Set of 3 Organic Tints",
                      price: 1850,
                      image: "/images/botanical-4b31360c59.jpg",
                    })
                  }
                  className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[11px] font-bold hover:bg-primary-container shadow-xs"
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
