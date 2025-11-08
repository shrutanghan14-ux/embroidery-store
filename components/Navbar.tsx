"use client";
import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import Button from "./ui/Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur dark:bg-black/40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Embroidery Co.
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/catalog" className="text-sm hover:opacity-80">Shop</Link>
          <Link href="/custom"  className="text-sm hover:opacity-80">Customize</Link>
          <Link href="/about"   className="text-sm hover:opacity-80">About</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" aria-label="Menu" className="md:hidden p-2">
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="gap-2">
            <ShoppingBag className="h-5 w-5" />
            Cart
          </Button>
        </div>
      </div>
    </header>
  );
}
