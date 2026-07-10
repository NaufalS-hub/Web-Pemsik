import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

const MahasiswaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [mahasiswa, setMahasiswa] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMahasiswa();
  }, [id]); 

  const fetchMahasiswa = async () => {
    try {
      const res = await getMahasiswa(id);
      setMahasiswa(res.data);
    } catch (err) {
      toastError("Gagal mengambil data mahasiswa: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Memuat data...</p>;
  if (!mahasiswa) return <p className="text-center mt-10">Data tidak ditemukan</p>;

  return (
    <Card className="max-w-xl mx-auto mt-10">
      <Heading as="h2">Detail Mahasiswa</Heading>
      <div className="space-y-4 mt-4 text-left text-gray-700">
        <div>
          <p className="text-sm text-gray-500 font-semibold">NIM</p>
          <p className="text-lg">{mahasiswa.nim}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 font-semibold">Nama</p>
          <p className="text-lg">{mahasiswa.nama}</p>
        </div>
        {/* Render status jika ada di database */}
        {mahasiswa.status !== undefined && (
          <div>
             <p className="text-sm text-gray-500 font-semibold">Status</p>
             <p className="text-lg">{mahasiswa.status ? "Aktif" : "Non-Aktif"}</p>
          </div>
        )}
        <Button onClick={() => navigate(-1)} className="mt-4">Kembali</Button>
      </div>
    </Card>
  );
};

export default MahasiswaDetail;