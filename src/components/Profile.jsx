"use client";

import * as React from "react";
import { ArrowLeft, Check, CloudUpload, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Script from "next/script";

export function Profile({ onBack, onNext }) {
  const [preview, setPreview] = React.useState(null);
  const [error, setError] = React.useState("");
  const fileInputRef = React.useRef(null);
  const toastRef = React.useRef(null);

  const handleComplete = () => {
    if (toastRef.current) {
      if (typeof toastRef.current.show === "function") {
        toastRef.current.show("Finished!");
      } else {
        toastRef.current.setAttribute("open", "");
      }
    }

    setTimeout(() => {
      onNext?.();
    }, 1500);
  };

  const handleFile = (file) => {
    if (!file) return;
    setError("");

    const validTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Зөвхөн PNG, JPG, эсвэл WEBP зураг оруулна уу.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Зургийн хэмжээ 5MB-аас ихгүй байх ёстой.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  return (
    <div className="mx-auto grid w-full max-w-sm gap-4 m-7">
      <Script src="/sakuga-vfx/toast.js" />

      {/* Stepper Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <span className="flex justify-center items-center bg-black text-white w-5 h-5 rounded-full">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span className="text-[12px] font-medium">Account</span>
        </div>

        <div className="bg-gray-300 flex-1 mx-2 h-[1px]" />

        <div className="flex items-center gap-1.5">
          <span className="flex justify-center items-center bg-black text-white w-5 h-5 rounded-full">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span className="text-[12px] font-medium">Personal</span>
        </div>

        <div className="bg-gray-300 flex-1 mx-2 h-[1px]" />

        <div className="flex items-center gap-1.5">
          <span className="flex justify-center items-center bg-black text-white w-5 h-5 rounded-full text-[11px] font-medium">
            3
          </span>
          <span className="text-[12px] font-medium">Profile</span>
        </div>
      </div>

      {/* Main Card */}
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-lg">Profile image</CardTitle>
          <CardDescription>
            Step 3 of 3 — Upload a photo to personalize your profile.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-6">
          {/* Avatar Preview Circle */}
          <div className="w-24 h-24 rounded-full border border-gray-200 bg-gray-50/50 flex items-center justify-center overflow-hidden">
            {preview ? (
              <img
                src={preview}
                alt="Profile preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-8 h-8 text-gray-500 stroke-[1.5]" />
            )}
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="w-full border border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50/80 transition-colors"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <CloudUpload className="w-6 h-6 text-gray-500 mb-2 stroke-[1.5]" />
            <p className="text-sm font-medium text-gray-900">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-500 mt-1">
              PNG, JPG, or WEBP up to 5MB
            </p>
          </div>

          {error && <p className="text-xs text-red-500 text-center">{error}</p>}
        </CardContent>

        <CardFooter className="flex justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button onClick={handleComplete} type="button">
            Complete registration
          </Button>
        </CardFooter>
      </Card>
      <sakuga-toast ref={toastRef}>Finished!</sakuga-toast>
    </div>
  );
}
