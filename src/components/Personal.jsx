"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Script from "next/script";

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

export function Personal({ next, back }) {
  const [spacing, setSpacing] = React.useState("4");
  const [gender, setGender] = React.useState("");
  const [birthday, setBirthday] = React.useState("");
  const selectedSpacing = spacingOptions.find(
    (option) => option.value === spacing,
  );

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
          <span className="flex justify-center items-center bg-black text-white px-2 py-0.5 rounded-full text-[12px]">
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
        <CardHeader>
          <CardTitle className="font-bold">Personal details</CardTitle>
          <CardDescription>
            Step 2 of 3 - Tell us a bit about yourself.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="flex justify-between">
                <div className="grid w-42 gap-2">
                  <Label htmlFor="text-spacing">First name</Label>
                  <Input
                    id="text-spacing"
                    type="text"
                    placeholder="Alex"
                    required
                  />
                </div>
                <div className="grid w-42 gap-2">
                  <Label htmlFor="text-spacing">Last name</Label>
                  <Input
                    id="text-spacing"
                    type="text"
                    placeholder="John"
                    required
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger id="gender" className="w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Gender</SelectLabel>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">
                        Prefer not to say
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="birthday">Birthday</Label>
                <Input
                  id="birthday"
                  type="date"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                  className="block w-full text-gray-400"
                  required
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-between gap-2">
          <sakuga-button variant="secondary" onClick={back}>
            Back
          </sakuga-button>{" "}
          <sakuga-button variant="secondary" onClick={next}>
            Next
          </sakuga-button>
        </CardFooter>
      </Card>
    </div>
  );
}
