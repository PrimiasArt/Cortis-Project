import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyLink from "@/components/CopyLink";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { CATEGORIES, MODERATION, PROGRESS } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await db.bySlug((await params).slug);
  if (!p || p.moderation_status !== "APPROVED") return { title: "Project", robots: { index: false } };
  const description = `${CATEGORIES[p.category]} · ${p.location_country}`;
  return {
    title: p.title,
    description,
    openGraph: { title: p.title, description, images: p.image_url.startsWith("http") ? [p.image_url] : [] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = await db.bySlug((await params).slug);
  if (!p) notFound();
  if (p.moderation_status !== "APPROVED") {
    const user = await currentUser();
    if (!user || (user.id !== p.author_id && user.role !== "ADMIN")) notFound();
  }
  return (
    <article className="detail">
      <img src={p.image_url} alt={p.title} />
      <div className="card">
        {p.moderation_status !== "APPROVED" && <p className="notice">Xem trước · {MODERATION[p.moderation_status]}</p>}
        <span className="tag">{CATEGORIES[p.category]}</span>
        <h1>{p.title}</h1>
        <dl>
          <dt>Địa điểm & Quốc gia</dt><dd>{p.location_country}</dd>
          <dt>Trạng thái</dt><dd>{PROGRESS[p.project_status]}</dd>
        </dl>
        <div className="row">
          <a className="btn" href={p.source_url} target="_blank" rel="noopener noreferrer">Xem nguồn ↗</a>
          <CopyLink />
          <Link href="/pack1" className="btn ghost">← Gallery</Link>
        </div>
      </div>
    </article>
  );
}
