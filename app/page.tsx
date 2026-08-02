import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { Stone } from 'lucide-react';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-green-100 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16  dark:bg-black sm:items-start">
        <div className=" flex flex-row  items-center justify-between p-[2cqw] gap-x-[1cqw]">
          <div className="flex flex-col justify-center items-start gap-y-2 pt-[5cqw] pb-[2cqw]">
            <h1 className={`${geistMono.className} text-8xl`}>Boulder</h1>
            <p className={`${geistMono.className} text-2xl`}> 
              Your financial goals, hurdles, and roadmap simplified.
            </p>
            <Link
              href="/onboarding"
              >
              <Button className={`${geistMono.className} text-md p-[0.5cqw]`}size='lg' type="submit">Get Started</Button>
            </Link>
          </div>
          <div className="flex w-full  justify-center">
            <Stone className="h-48 w-48"/>
          </div>
          
        </div>
      
      </main>
    </div>
  );
}
