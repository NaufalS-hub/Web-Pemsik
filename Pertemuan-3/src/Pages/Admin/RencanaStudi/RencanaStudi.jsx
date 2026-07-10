import React, { useState, useEffect } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableRencanaStudi from "./TableRencanaStudi";
import ModalRencanaStudi from "./ModalRencanaStudi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmDelete } from "@/Utils/Helpers/SwalHelpers";

import { getAllKelas, storeKelas, updateKelas, deleteKelas } from "@/Utils/Apis/KelasApi";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { getAllMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { getAllMatakuliah } from "@/Utils/Apis/MatakuliahApi";

export default function RencanaStudi() {
  const [kelas, setKelas] = useState([]);
  const [dosen, setDosen] = useState([]);
  const [mahasiswa, setMahasiswa] = useState([]);
  const [mataKuliah, setMataKuliah] = useState([]);

  const [selectedMhs, setSelectedMhs] = useState({});
  const [selectedDsn, setSelectedDsn] = useState({});
  const [form, setForm] = useState({ mata_kuliah_id: "", dosen_id: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [resKelas, resDosen, resMahasiswa, resMataKuliah] = await Promise.all([
        getAllKelas(), getAllDosen(), getAllMahasiswa(), getAllMatakuliah()
      ]);
      setKelas(resKelas.data || []);
      setDosen(resDosen.data || []);
      setMahasiswa(resMahasiswa.data || []);
      setMataKuliah(resMataKuliah.data || []);
    } catch (error) {
      toastError("Gagal mengambil data dari server");
    }
  };

  const mataKuliahSudahDipakai = kelas.map(k => String(k.mata_kuliah_id));
  const mataKuliahBelumAdaKelas = mataKuliah.filter(m => !mataKuliahSudahDipakai.includes(String(m.id)));

  // --- FUNGSI BANTUAN HITUNG SKS ---
  const hitungSksMahasiswa = (mhsId) => {
    return kelas
      .filter(k => (k.mahasiswa_ids || []).includes(String(mhsId)))
      .reduce((total, k) => {
        const mk = mataKuliah.find(m => String(m.id) === String(k.mata_kuliah_id));
        return total + (mk ? Number(mk.sks) : 0);
      }, 0);
  };

  const hitungSksDosen = (dsnId) => {
    return kelas
      .filter(k => String(k.dosen_id) === String(dsnId))
      .reduce((total, k) => {
        const mk = mataKuliah.find(m => String(m.id) === String(k.mata_kuliah_id));
        return total + (mk ? Number(mk.sks) : 0);
      }, 0);
  };

  const handleAddMahasiswa = async (kelasItem, mhsId) => {
    if (!mhsId) return toastError("Pilih mahasiswa terlebih dahulu!");
    if ((kelasItem.mahasiswa_ids || []).includes(mhsId)) return toastError("Mahasiswa sudah terdaftar di kelas ini");
    
    const mhs = mahasiswa.find(m => String(m.id) === String(mhsId));
    const mk = mataKuliah.find(m => String(m.id) === String(kelasItem.mata_kuliah_id));
    
    const currentSks = hitungSksMahasiswa(mhsId);
    const nextSks = currentSks + Number(mk?.sks || 0);

    if (nextSks > (mhs?.max_sks || 0)) {
      return toastError(`Gagal! SKS Mahasiswa melebihi batas maksimal (Terambil: ${currentSks}, Max: ${mhs?.max_sks || 0})`);
    }

    const updated = { ...kelasItem, mahasiswa_ids: [...(kelasItem.mahasiswa_ids || []), mhsId] };
    await updateKelas(kelasItem.id, updated);
    toastSuccess("Mahasiswa berhasil ditambahkan!");
    setSelectedMhs(prev => ({ ...prev, [kelasItem.id]: "" }));
    fetchData();
  };

  const handleDeleteMahasiswa = async (kelasItem, mhsId) => {
    const updated = { ...kelasItem, mahasiswa_ids: kelasItem.mahasiswa_ids.filter(id => String(id) !== String(mhsId)) };
    await updateKelas(kelasItem.id, updated);
    toastSuccess("Mahasiswa dihapus dari kelas");
    fetchData();
  };

  const handleChangeDosen = async (kelasItem) => {
    const dsnId = selectedDsn[kelasItem.id];
    if (!dsnId) return toastError("Pilih dosen pengganti terlebih dahulu!");

    const dsn = dosen.find(d => String(d.id) === String(dsnId));
    const mk = mataKuliah.find(m => String(m.id) === String(kelasItem.mata_kuliah_id));

    const currentSks = hitungSksDosen(dsnId);
    const nextSks = currentSks + Number(mk?.sks || 0);

    if (nextSks > (dsn?.max_sks || 0)) {
      return toastError(`Gagal! Beban mengajar Dosen melebihi batas maksimal (Terambil: ${currentSks}, Max: ${dsn?.max_sks || 0})`);
    }

    await updateKelas(kelasItem.id, { ...kelasItem, dosen_id: dsnId });
    toastSuccess("Dosen berhasil diperbarui!");
    fetchData();
  };

  const handleDeleteKelas = async (kelasId) => {
    confirmDelete(async () => {
      await deleteKelas(kelasId);
      toastSuccess("Kelas berhasil dihapus");
      fetchData();
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.mata_kuliah_id || !form.dosen_id) return toastError("Form tidak lengkap");
    await storeKelas({ ...form, mahasiswa_ids: [] });
    setIsModalOpen(false);
    toastSuccess("Kelas baru berhasil ditambahkan!");
    fetchData();
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Manajemen Rencana Studi</Heading>
          <Button onClick={() => { setForm({ mata_kuliah_id: "", dosen_id: "" }); setIsModalOpen(true); }}>+ Tambah Kelas</Button>
        </div>
        
        {kelas.length === 0 ? (
            <div className="text-center py-8 text-gray-500 bg-gray-50 rounded border border-dashed">Belum ada kelas yang dibuka. Silakan tambah kelas.</div>
        ) : (
            <TableRencanaStudi
              kelas={kelas} mahasiswa={mahasiswa} dosen={dosen} mataKuliah={mataKuliah}
              selectedMhs={selectedMhs} setSelectedMhs={setSelectedMhs}
              selectedDsn={selectedDsn} setSelectedDsn={setSelectedDsn}
              handleAddMahasiswa={handleAddMahasiswa} handleDeleteMahasiswa={handleDeleteMahasiswa}
              handleChangeDosen={handleChangeDosen} handleDeleteKelas={handleDeleteKelas}
            />
        )}
      </Card>
      <ModalRencanaStudi
        isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
        form={form} dosen={dosen} mataKuliah={mataKuliahBelumAdaKelas}
      />
    </>
  );
}