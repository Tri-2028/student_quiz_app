"use client";

import Link from "next/link";
import { SignOutButton } from "@clerk/nextjs";

import Button from "../../src/components/ui/Button";

export default function ProfileActions() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link href="/my-account" className="w-full sm:w-auto">
          <Button variant="primary" className="w-full sm:w-auto">
            Edit Profile
          </Button>
        </Link>


        <Link href="/dashboard" className="w-full sm:w-auto">
          <Button variant="ghost" className="w-full sm:w-auto">
            Back to Dashboard
          </Button>
        </Link>
      </div>

      <div className="w-full sm:w-auto">
        <SignOutButton>
          <Button variant="secondary" className="w-full sm:w-auto">
            Logout
          </Button>
        </SignOutButton>
      </div>
    </div>
  );
}

