import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface SinhVien {
  id: number;
  name: string;
  email: string;
}

const Bai2 = () => {
  const [list, setlist] = useState<SinhVien[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get<SinhVien[]>(
          "https://jsonplaceholder.typicode.com/users"
        );
        setlist(res.data ?? []);
      } catch (e) {
        setErr("Lỗi khi tải danh sách sinh viên");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h2>Danh sách sinh viên</h2>
      {loading && <div>Đang tải...</div>}
      {err && <div style={{ color: "red" }}>{err}</div>}
      <ul>
        {list.map((sv) => (
          <li key={sv.id} style={{ marginBottom: 8 }}>
            <Link to={`/bai2/${sv.id}`}>{sv.name}</Link>
            <div style={{ fontSize: 12, color: "#555" }}>{sv.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bai2;
