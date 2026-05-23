"use client";

import { useCallback, useEffect, useState } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { CourseGrid } from "@/components/courses/course-grid";
import type { CourseCardData } from "@/components/courses/course-card";
import { FieldError } from "@/components/field-error";
import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validateCourseFilter } from "@/lib/validate-client";

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const fetchCourses = useCallback(async () => {
    setFieldErrors({});
    const validation = validateCourseFilter({ search, minPrice, maxPrice });

    if (!validation.success) {
      setFieldErrors(validation.fields);
      toast.error(validation.message);
      setLoading(false);
      return;
    }

    setLoading(true);
    const params = new URLSearchParams();
    const { search: q, minPrice: min, maxPrice: max } = validation.data;
    if (q) params.set("search", q);
    if (min !== undefined) params.set("minPrice", String(min));
    if (max !== undefined) params.set("maxPrice", String(max));

    const res = await fetch(`/api/courses?${params}`);
    const data = await res.json();

    if (!res.ok) {
      if (data.fields) setFieldErrors(data.fields);
      toast.error(data.error ?? "Failed to load courses");
      setCourses([]);
    } else {
      setCourses(data.courses ?? []);
    }
    setLoading(false);
  }, [search, minPrice, maxPrice]);

  useEffect(() => {
    const t = setTimeout(fetchCourses, 300);
    return () => clearTimeout(t);
  }, [fetchCourses]);

  return (
    <>
      <Section className="border-b border-border bg-muted/20 pb-10 pt-12">
        <Container>
          <SectionHeader
            eyebrow="Catalog"
            title="All courses"
            description="Search by keyword or filter by price range. Prices shown in USD."
            align="left"
            className="mb-0"
          />
        </Container>
      </Section>

      <Section className="pt-10">
        <Container>
          <div className="mb-10 rounded-xl border border-border bg-card p-6 shadow-sm">
            <div className="grid gap-4 md:grid-cols-4 md:items-end">
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="search"
                    className="pl-9"
                    placeholder="Title or description…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <FieldError message={fieldErrors.search?.[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="min">Min price ($)</Label>
                <Input
                  id="min"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <FieldError message={fieldErrors.minPrice?.[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max">Max price ($)</Label>
                <Input
                  id="max"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Any"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
                <FieldError message={fieldErrors.maxPrice?.[0]} />
              </div>
            </div>
            <Button className="mt-4 md:hidden" onClick={fetchCourses}>
              Apply filters
            </Button>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-xl border border-border bg-muted"
                />
              ))}
            </div>
          ) : courses.length > 0 ? (
            <CourseGrid courses={courses} />
          ) : (
            <p className="rounded-xl border border-dashed border-border py-16 text-center text-muted-foreground">
              No courses match your filters.
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}
