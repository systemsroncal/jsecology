"use client";

import { Providers } from "@/components/layout/Providers";
import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return <Providers>{children}</Providers>;
}
