"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { courseFormSchema } from "@/lib/validations";
import { validateClient } from "@/lib/validate-client";

type CourseFormData = {
  title: string;
  description: string;
  price: number;
};

type Props = {
  initial?: CourseFormData;
  courseId?: string;
};

export function CourseForm({ initial, courseId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [priceDollars, setPriceDollars] = useState(
    initial ? (initial.price / 100).toFixed(2) : "",
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});

    const validation = validateClient(courseFormSchema, {
      title,
      description,
      priceDollars,
    });

    if (!validation.success) {
      setFieldErrors(validation.fields);
      toast.error(validation.message);
      return;
    }

    setLoading(true);
    const url = courseId ? `/api/courses/${courseId}` : "/api/courses";
    const method = courseId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fields) setFieldErrors(data.fields);
        toast.error(data.error ?? "Failed to save course");
        return;
      }
      toast.success(courseId ? "Course updated" : "Course created");
      router.push("/dashboard/creations");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Course title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <FieldError message={fieldErrors.title?.[0]} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={5}
          className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
        <FieldError message={fieldErrors.description?.[0]} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">Price (USD)</Label>
        <Input
          id="price"
          type="number"
          step="0.01"
          min="0"
          value={priceDollars}
          onChange={(e) => setPriceDollars(e.target.value)}
        />
        <FieldError message={fieldErrors.priceDollars?.[0] ?? fieldErrors.price?.[0]} />
      </div>
      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : courseId ? "Update course" : "Create course"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
