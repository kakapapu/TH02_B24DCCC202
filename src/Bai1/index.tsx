import { useState } from "react";
import axios from "axios";

const Bai1 = () => {
  const [thanhPho, setThanhPho] = useState("");
  const [duLieu, setDuLieu] = useState<{ nhietDo: string; moTa: string } | null>(null);

  const layBai1 = async () => {
    try {
      const ketQua = await axios.get(`https://wttr.in/${thanhPho}?format=j1`);
      const hienTai = ketQua.data.current_condition[0];
      setDuLieu({
        nhietDo: hienTai.temp_C,
        moTa: hienTai.weatherDesc[0].value,
      });
    } catch (loi) {
      console.error("Lỗi khi lấy thời tiết:", loi);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", textAlign: "center" }}>
      <h2>Thời tiết</h2>
      <input
        type="text"
        value={thanhPho}
        onChange={(e) => setThanhPho(e.target.value)}
        placeholder="Nhập tên thành phố..."
        style={{ padding: "8px", width: "70%" }}
      />
      <button onClick={layBai1} style={{ padding: "8px 12px", marginLeft: "10px" }}>
        Xem
      </button>

      {duLieu && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px", borderRadius: "6px" }}>
          <p><b>Nhiệt độ:</b> {duLieu.nhietDo}°C</p>
          <p><b>Tình trạng:</b> {duLieu.moTa}</p>
        </div>
      )}
    </div>
  );
};

export default Bai1;