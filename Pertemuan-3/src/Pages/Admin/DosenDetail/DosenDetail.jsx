import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDosen } from "@/Utils/Apis/DosenApi";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

const DosenDetail = () => {
  const { id } = useParams();
  const [dosen, setDosen] = useState(null);

  useEffect(() => {
    getDosen(id).then((res) => setDosen(res.data)).catch(console.error);
  }, [id]);

  if (!dosen) return <div className="p-4">Loading...</div>;

  return (
    <Card>
      <Heading>Detail Dosen</Heading>
      <div className="mt-4 space-y-2 text-gray-700">
        <p><strong>NIDN:</strong> {dosen.nidn}</p>
        <p><strong>Nama Dosen:</strong> {dosen.nama}</p>
        <p>
          <strong>Status:</strong>{" "}
          {dosen.status ? (
            <span className="inline-block bg-green-500 text-white px-3 py-1 rounded text-xs font-semibold">Aktif</span>
          ) : (
            <span className="inline-block bg-red-500 text-white px-3 py-1 rounded text-xs font-semibold">Non-Aktif</span>
          )}
        </p>
      </div>
      <div className="mt-6">
        <Link to="/admin/dosen">
          <Button variant="secondary">Kembali</Button>
        </Link>
      </div>
    </Card>
  );
};

export default DosenDetail;