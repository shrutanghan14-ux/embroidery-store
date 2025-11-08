"use client";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Premium <span className="underline decoration-4 underline-offset-8">Embroidery</span> T-Shirts
          </h1>
          <p className="text-lg text-black/70 dark:text-white/70">
            Pick a design or upload your art. Perfect stitches, premium fabric, fast shipping.
          </p>
          <div className="flex gap-3">
            <Button size="lg">Shop Now</Button>
            <Button size="lg" variant="outline">Customize Yours</Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="aspect-square rounded-2xl border border-black/10 bg-gradient-to-br from-black/5 to-transparent shadow-xl dark:border-white/10 dark:from-white/10"
        />
      </section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-14 grid gap-4 sm:grid-cols-3"
      >
        {["Soft Cotton", "Colorfast Threads", "Easy Returns"].map((t) => (
          <div key={t} className="rounded-xl border border-black/10 p-6 text-center text-sm dark:border-white/10">
            {t}
          </div>
        ))}
      </motion.section>
    </main>
  );
}
