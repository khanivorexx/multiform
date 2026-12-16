"use client";

import * as React from "react";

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

      // Гарчиг
      ctx.fillStyle = "#09090b";
      ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
      ctx.fillText("Create your account", 4, 26);

      // Дэд гарчиг
      ctx.fillStyle = "#71717a";
      ctx.font = "13px system-ui, -apple-system, sans-serif";
      ctx.fillText("Step 1 of 3 - Set up your login credentials.", 4, 48);

      setHeaderImg(canvas.toDataURL("image/png"));
    }
  }, []);

  return (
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
  );
}
