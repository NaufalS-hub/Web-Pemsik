import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastError, toastSuccess } from "@/Utils/Helpers/ToastHelpers";

import { useMahasiswa, useStoreMahasiswa, useUpdateMahasiswa, useDeleteMahasiswa } from "@/Utils/Hooks/useMahasiswa";

// Import API tambahan untuk hitung SKS
import { getAllKelas } from "@/Utils/Apis/KelasApi";
import { getAllMatakuliah } from "@/Utils/Apis/MatakuliahApi";

const Mahasiswa = () => {
  const navigate = useNavigate();
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [sortBy, setSortBy] = useState("nama");
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");

  const [kelasAll, setKelasAll] = useState([]);
  const [matkulAll, setMatkulAll] = useState([]);

  // Ambil data kelas dan matkul untuk menghitung SKS
  useEffect(() => {
    Promise.all([getAllKelas(), getAllMatakuliah()]).then(([resK, resM]) => {
      setKelasAll(resK.data || []);
      setMatkulAll(resM.data || []);
    }).catch(() => console.error("Gagal load data SKS"));
  }, []);

  const { data: result = { data: [], total: 0 }, isLoading: isLoadingMahasiswa } = useMahasiswa({
    q: search, _sort: sortBy, _order: sortOrder, _page: page, _limit: limit,
  });

  const mahasiswa = result.data;
  const totalCount = result.total;
  const totalPages = Math.ceil(totalCount / limit) || 1;

  const { mutate: store } = useStoreMahasiswa();
  const { mutate: update } = useUpdateMahasiswa();
  const { mutate: remove } = useDeleteMahasiswa();

  const openAddModal = () => { setModalOpen(true); setSelectedMahasiswa(null); };
  const openEditModal = (mhs) => { setModalOpen(true); setSelectedMahasiswa(mhs); };
  const handleDelete = (id) => confirmDelete(() => remove(id));

  const handleSubmit = (formData) => {
    if (selectedMahasiswa) {
      confirmUpdate(() => { update({ id: formData.id, data: formData }); setModalOpen(false); });
      return false;
    } else {
      const { id, ...dataToStore } = formData;
      store(dataToStore); setModalOpen(false);
      return true;
    }
  };

  const getTotalSks = (mhsId) => {
    return kelasAll
      .filter(k => (k.mahasiswa_ids || []).includes(String(mhsId)))
      .map(k => matkulAll.find(mk => String(mk.id) === String(k.mata_kuliah_id))?.sks || 0)
      .reduce((a, b) => Number(a) + Number(b), 0);
  };

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Daftar Mahasiswa</Heading>
          <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <input type="text" placeholder="Cari nama/NIM..." className="border px-3 py-1 rounded flex-grow" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className="border px-3 py-1 rounded">
            <option value="nama">Sort by Nama</option>
            <option value="nim">Sort by NIM</option>
          </select>
          <select value={sortOrder} onChange={(e) => { setSortOrder(e.target.value); setPage(1); }} className="border px-3 py-1 rounded">
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
          <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }} className="border px-3 py-1 rounded">
            <option value={5}>5 / halaman</option>
            <option value={10}>10 / halaman</option>
            <option value={25}>25 / halaman</option>
          </select>
        </div>

        <MahasiswaTable 
          mahasiswa={mahasiswa} 
          isLoading={isLoadingMahasiswa} 
          openEditModal={openEditModal} 
          onDelete={handleDelete} 
          onDetail={(id) => navigate(`/admin/mahasiswa/${id}`)}
          getTotalSks={getTotalSks} 
        />

        <div className="flex justify-between items-center mt-4">
          <p className="text-sm">Halaman {page} dari {totalPages}</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50" onClick={handlePrev} disabled={page === 1}>Prev</button>
            <button className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50" onClick={handleNext} disabled={page === totalPages}>Next</button>
          </div>
        </div>
      </Card>
      
      <MahasiswaModal isModalOpen={isModalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} selectedMahasiswa={selectedMahasiswa} />
    </>
  );
};

export default Mahasiswa;