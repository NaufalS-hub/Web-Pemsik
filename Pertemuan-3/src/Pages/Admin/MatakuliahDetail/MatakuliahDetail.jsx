import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMatakuliah } from "@/Utils/Apis/MatakuliahApi";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

const MatakuliahDetail = () => {
  const { id } = useParams();
  const [matakuliah, setMatakuliah] = useState(null);

  useEffect(() => {
    getMatakuliah(id).then((res) => setMatakuliah(res.data)).catch(console.error);
  }, [id]);

  if (!matakuliah) return <div className="p-4">Loading...</div>;

  return (
    <Card>
      <Heading>Detail Mata Kuliah</Heading>
      <div className="mt-4 space-y-2 text-gray-700">
        <p><strong>Kode MK:</strong> {matakuliah.kode}</p>
        <p><strong>Nama Mata Kuliah:</strong> {matakuliah.nama_mk}</p>
        <p><strong>SKS:</strong> {matakuliah.sks}</p>
      </div>
      <div className="mt-6">
        <Link to="/admin/matakuliah">
          <Button variant="secondary">Kembali</Button>
        </Link>
      </div>
    </Card>
  );
};

export default MatakuliahDetail;