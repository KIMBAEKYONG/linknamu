"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 응답이 늦게 도착해도 이미 표시된 더 큰 값을 되돌리지 않습니다.
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    async function loadCounts() {
      try {
        const res = await fetch("/api/clicks");
        if (!res.ok) return;
        const data: Counts = await res.json();
        setCounts((prev) => mergeCounts(prev, data));
      } catch {
        // 불러오지 못해도 링크는 그대로 쓸 수 있도록 0회로 둡니다.
      }
    }
    loadCounts();
  }, []);

  async function handleOpen(id: string) {
    try {
      const res = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!res.ok) return;
      const { count }: { count: number } = await res.json();
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch {
      // 집계에 실패해도 링크 이동은 막지 않습니다.
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onOpen={() => handleOpen(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
