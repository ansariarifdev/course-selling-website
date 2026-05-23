"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { PurchaseModal } from "@/components/courses/purchase-modal";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Props = {
  courseId: string;
  courseTitle: string;
  price: number;
  isOwner: boolean;
  isPurchased: boolean;
  isLoggedIn: boolean;
};

export function CourseActions({
  courseId,
  courseTitle,
  price,
  isOwner,
  isPurchased,
  isLoggedIn,
}: Props) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this course permanently?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/courses/${courseId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Delete failed");
        return;
      }
      toast.success("Course deleted");
      router.push("/dashboard/creations");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setDeleting(false);
    }
  }

  if (isOwner) {
    return (
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`/dashboard/creations/${courseId}/edit`} variant="outline">
          Edit course
        </ButtonLink>
        <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting…" : "Delete course"}
        </Button>
      </div>
    );
  }

  if (isPurchased) {
    return (
      <Badge variant="secondary" className="px-4 py-2 text-sm">
        ✓ Already purchased
      </Badge>
    );
  }

  return (
    <>
      {isLoggedIn ? (
        <Button size="lg" onClick={() => setModalOpen(true)}>
          Buy now
        </Button>
      ) : (
        <ButtonLink href={`/login?callbackUrl=/courses/${courseId}`} size="lg">
          Log in to purchase
        </ButtonLink>
      )}
      <PurchaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        courseId={courseId}
        courseTitle={courseTitle}
        price={price}
      />
    </>
  );
}
