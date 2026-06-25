"use client";

import type { PropsWithChildren } from "react";
import { ClerkProvider } from "@clerk/nextjs";

export default function ClerkProviderWrapper({
  children,
}: PropsWithChildren) {
  return <ClerkProvider>{children}</ClerkProvider>;
}

