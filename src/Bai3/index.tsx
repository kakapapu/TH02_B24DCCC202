import axios from "axios";
import { useEffect, useState } from "react";

interface TinTuc {
  id: number;
  title: string;
  summary: string;
  imageUrl: string | null;
  url: string;
  publishedAt: string;
}

const Bai3 = () => {
  const [tin, setTin] = useState<TinTuc[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10",
          { timeout: 10000 }
        );
        const data = res.data?.results ?? res.data ?? [];
        const mapped: TinTuc[] = (data as any[]).map((a) => {
          const img = a.imageUrl ?? a.image_url ?? a.image ?? a.feature_image ?? a.featured_image ?? null;
          return {
            id: a.id,
            title: a.title,
            summary: a.summary,
            imageUrl: img ?? null,
            url: a.url,
            publishedAt: a.published_at ?? a.publishedAt ?? "",
          } as TinTuc;
        });
        setTin(mapped);
      } catch (e) {
        setErr("Lỗi khi tải tin tức");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>Tin tức (Spaceflight)</h2>
      {loading && <div>Đang tải...</div>}
      {err && <div style={{ color: "red" }}>{err}</div>}
      <div style={{ display: "grid", gap: 12 }}>
        {tin.map((t) => (
          <article key={t.id} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <div style={{ width: "100%", overflow: "hidden", borderRadius: 6 }}>
              <img
                src={t.imageUrl ?? "https://via.placeholder.com/800x400?text=No+Image"}
                alt={t.title}
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.tried) {
                    target.dataset.tried = "1";
                    target.src = "https://via.placeholder.com/800x400?text=No+Image";
                  }
                }}
                style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
              />
            </div>
            <h3 style={{ marginTop: 8 }}>{t.title}</h3>
            <div style={{ fontSize: 14, color: "#444" }}>{t.summary}</div>
            <div style={{ marginTop: 8 }}>
              <a href={t.url} target="_blank" rel="noreferrer">Đọc thêm tại đây</a>
            </div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
              Ngày đăng: {t.publishedAt ? new Date(t.publishedAt).toLocaleString() : "-"}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Bai3;
