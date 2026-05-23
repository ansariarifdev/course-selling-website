"use client";

import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/api";
import { modalBackdrop, modalPanel } from "@/lib/motions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = {
  open: boolean;
  onClose: () => void;
  courseId: string;
  courseTitle: string;
  price: number;
};

export function PurchaseModal({
  open,
  onClose,
  courseId,
  courseTitle,
  price,
}: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    try {
      const res = await fetch(`/api/courses/${courseId}/purchase`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Purchase failed");
        return;
      }
      setSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.65 },
        colors: ["#4F46E5", "#0D9488", "#818CF8"],
      });
      toast.success("Course purchased!");
      setTimeout(() => {
        onClose();
        router.refresh();
      }, 1500);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.button
            type="button"
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close"
          />
          <motion.div
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 w-full max-w-md"
            role="dialog"
            aria-modal="true"
          >
            <Card>
              {success ? (
                <CardContent className="py-10 text-center">
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary">
                    ✓
                  </div>
                  <CardTitle className="text-xl">You&apos;re enrolled!</CardTitle>
                  <CardDescription className="mt-2">
                    Enjoy {courseTitle}
                  </CardDescription>
                </CardContent>
              ) : (
                <>
                  <CardHeader>
                    <CardTitle>Confirm purchase</CardTitle>
                    <CardDescription>
                      Simulated payment — no real charge. You&apos;re buying{" "}
                      <strong className="text-foreground">{courseTitle}</strong> for{" "}
                      <strong className="text-foreground">{formatPrice(price)}</strong>.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="gap-2">
                    <Button variant="outline" className="flex-1" onClick={onClose}>
                      Cancel
                    </Button>
                    <Button className="flex-1" onClick={handleConfirm} disabled={loading}>
                      {loading ? "Processing…" : "Confirm"}
                    </Button>
                  </CardFooter>
                </>
              )}
            </Card>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
