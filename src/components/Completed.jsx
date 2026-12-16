"use client";

import * as React from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import FoldSend from "@/components/FoldSend";
import Shredder from "@/components/Shredder";

export function Created({
  username = "@alex.rivera",
  fullName = "Alex Rivera",
  hasImage = true,
  onStartOver,
  onGoToDashboard,
}) {
  const accountItems = [
    { id: "account", label: "Account", value: username },
    { id: "personal", label: "Personal details", value: fullName },
    {
      id: "profile",
      label: "Profile image",
      value: hasImage ? "Uploaded" : "Not uploaded",
      isGreen: hasImage,
    },
  ];
  return (
    <div className="mx-auto grid w-full max-w-sm gap-4 m-7">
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
          <span className="flex justify-center items-center bg-black text-white w-5 h-5 rounded-full">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span className="text-[12px] font-medium">Profile</span>
        </div>
      </div>

      <Card>
        <CardContent className="pt-8 pb-4 flex flex-col items-center text-center">
          {/* Ногоон зөв тэмдэг */}
          <div className="w-12 h-12 rounded-full bg-[#15803d] text-white flex items-center justify-center mb-5">
            <Check className="w-6 h-6 stroke-[2.5]" />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Account created
          </h2>
          <p className="text-xs text-gray-500 mt-1.5 mb-6">
            Your registration is complete. All three steps have been saved.
          </p>

          <div className="w-full flex justify-center">
            <Shredder
              items={accountItems}
              width={320}
              height={260}
              fallHeight={90}
              inset={4}
              gap={8}
              color="transparent"
              slitColor="#d1d5db"
              loop={true}
              renderItem={(item) => (
                <div className="flex justify-between items-center px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm shadow-xs select-none cursor-grab active:cursor-grabbing">
                  <span className="text-gray-500">{item.label}</span>
                  <span
                    className={`font-medium ${
                      item.isGreen !== undefined
                        ? item.isGreen
                          ? "text-[#15803d]"
                          : "text-gray-400"
                        : "text-gray-900"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              )}
            />
          </div>
        </CardContent>

        <CardFooter className="flex justify-between gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onStartOver}>
            Start over
          </Button>
          <FoldSend
            label="Go to dashboard"
            onSend={async () => {
              await onGoToDashboard?.();
            }}
          />
        </CardFooter>
      </Card>
    </div>
  );
}
