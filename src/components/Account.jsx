"use client";

import * as React from "react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Script from "next/script";
import PaperCrumple from "@/components/PaperCrumple";
import LaserFlow from "./LaserFlow";

const spacingOptions = [
  {
    className: "[--card-spacing:--spacing(4)]",
    label: "16px",
    value: "4",
  },
  {
    className: "[--card-spacing:--spacing(5)]",
    label: "20px",
    value: "5",
  },
  {
    className: "[--card-spacing:--spacing(6)]",
    label: "24px",
    value: "6",
  },
  {
    className: "[--card-spacing:--spacing(8)]",
    label: "32px",
    value: "8",
  },
];

export function Account({ daraa }) {
  const [spacing, setSpacing] = React.useState("4");
  const [headerImg, setHeaderImg] = React.useState("");

  const selectedSpacing = spacingOptions.find(
    (option) => option.value === spacing,
  );

  const cardRef = useRef(null);

  React.useEffect(() => {
    const canvas = document.createElement("canvas");
    const dpr = 2; // Тод харагдуулах
    canvas.width = 330 * dpr;
    canvas.height = 68 * dpr;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 330, 68);

      ctx.fillStyle = "#09090b";
      ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
      ctx.fillText("Create your account", 4, 26);

      ctx.fillStyle = "#71717a";
      ctx.font = "13px system-ui, -apple-system, sans-serif";
      ctx.fillText("Step 1 of 3 - Set up your login credentials.", 4, 48);

      setHeaderImg(canvas.toDataURL("image/png"));
    }
  }, []);

  return (
    <div style={{ position: "relative", height: "600px", overflow: "hidden" }}>
      <LaserFlow
        surfaceRef={cardRef}
        beamPosition={0.6}
        color="#3847ff"
        intensity={1.8}
        flare={1.5}
        spread={1.5}
        spill={1}
        fog={0.2}
        dust={1.6}
        revealImage="/your-ui.png"
        revealRadius={220}
        revealOpacity={0.6}
        beamWidth={1.5}
        streaks={1.5}
        dots={1}
        pulse={1.5}
        speed={1.5}
        seed={3}
        mouseInteraction
        intro
      />
      <div
        ref={cardRef}
        style={{
          position: "absolute",
          left: "18%",
          right: "28%",
          top: "52%",
          bottom: "-24px",
          borderRadius: "14px",
          background: "#0b0b0d",
        }}
      >
        <div className="mx-auto grid w-full max-w-sm gap-4 m-7">
          <Script src="/sakuga-vfx/button.js" strategy="afterInteractive" />
          <div className="flex justify-between items-center">
            <div className="flex justify-between items-center gap-1">
              <span className="flex justify-center items-center bg-black text-white px-2 py-0.5 rounded-full text-[12px]">
                1
              </span>
              <span className="text-[12px]">Account</span>{" "}
            </div>
            <div className="bg-gray-300 w-18 h-[0.3px] rounded-2xl"></div>
            <div className="flex justify-between items-center gap-1">
              <span className="flex justify-center items-center bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full text-[12px]">
                2
              </span>
              <span className="text-[12px]">Personal</span>
            </div>
            <div className="bg-gray-300 w-18 h-[0.3px] rounded-2xl"></div>
            <div className="flex justify-between items-center gap-1">
              <span className="flex justify-center items-center bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full text-[12px]">
                3
              </span>
              <span className="text-[12px]">Profile</span>
            </div>
          </div>
          <Card className={selectedSpacing?.className}>
            <CardHeader className="pb-2">
              <div className="w-full h-[68px] flex items-center justify-center overflow-hidden rounded-md cursor-grab active:cursor-grabbing">
                {headerImg && (
                  <PaperCrumple src={headerImg} width={330} height={68} />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email-spacing">Username</Label>
                    <Input
                      id="text-spacing"
                      type="text"
                      placeholder="nickname"
                      required
                    />
                    <p className="text-[10px] text-gray-500">
                      This will be your public handle
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email-spacing">Email</Label>
                    <Input
                      id="email-spacing"
                      type="email"
                      placeholder="m@example.com"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password-spacing">Password</Label>
                    </div>
                    <Input
                      id="password-spacing"
                      type="password"
                      placeholder="enter a strong password"
                      required
                    />
                    <p className="text-[10px] text-gray-500">
                      Must be at least 8 characters.
                    </p>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <sakuga-button variant="primary" onClick={daraa}>
                Continue
              </sakuga-button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
