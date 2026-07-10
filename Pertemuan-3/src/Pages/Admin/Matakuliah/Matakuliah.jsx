import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import MatakuliahTable from "./MatakuliahTable";
import MatakuliahModal from "./MatakuliahModal";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";

import { useMataKuliah, useStoreMatakuliah, useUpdateMatakuliah, useDeleteMatakuliah } from "@/Utils/Hooks/useMataKuliah";

const Matakuliah = () => {
  const navigate = useNavigate();
  const [selectedMatakuliah, setSelectedMatakuliah] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [sortBy, setSortBy] = useState("nama");
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");

  const { data: result = { data: [], total: 0 }, isLoading: isLoadingMatakuliah } = useMataKuliah({
    q: search, _sort: sortBy, _order: sortOrder, _page: page, _limit: limit,
  });

  const matakuliah = result.data;
  const totalCount = result.total;
  const totalPages = Math.ceil(totalCount / limit) || 1;

  const { mutate: store } = useStoreMatakuliah();
  const { mutate: update } = useUpdateMatakuliah();
  const { mutate: remove } = useDeleteMatakuliah();

  const openAddModal = () => { setModalOpen(true); setSelectedMatakuliah(null); };
  const openEditModal = (mk) => { setModalOpen(true); setSelectedMatakuliah(mk); };
  const handleDelete = (id) => confirmDelete(() => remove(id));

  const handleSubmit = (formData) => {
    if (selectedMatakuliah) {
      confirmUpdate(() => { update({ id: formData.id, data: formData }); setModalOpen(false); });
      return false;
    } else {
      const { id, ...dataToStore } = formData;
      store(dataToStore); setModalOpen(false);
      return true;
    }
  };

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Daftar Mata Kuliah</Heading>
          <Button onClick={openAddModal}>+ Tambah Mata Kuliah</Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <input type="text" placeholder="Cari matkul..." className="border px-3 py-1 rounded flex-grow" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className="border px-3 py-1 rounded">
            <option value="nama">Sort by Nama</option>
            <option value="kode">Sort by Kode</option>
          </select>
          <select value={sortOrder} onChange={(e) => { setSortOrder(e.target.value); setPage(1); }} className="border px-3 py-1 rounded">
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
          <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }} className="border px-3 py-1 rounded">
            <option value={5}>5 / halaman</option>
            <option value={10}>10 / halaman</option>
          </select>
        </div>

        <MatakuliahTable matakuliah={matakuliah} isLoading={isLoadingMatakuliah} openEditModal={openEditModal} onDelete={handleDelete} onDetail={(id) => navigate(`/admin/matakuliah/${id}`)} />

        <div className="flex justify-between items-center mt-4">
          <p className="text-sm">Halaman {page} dari {totalPages}</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50" onClick={handlePrev} disabled={page === 1}>Prev</button>
            <button className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50" onClick={handleNext} disabled={page === totalPages}>Next</button>
          </div>
        </div>
      </Card>
      <MatakuliahModal isModalOpen={isModalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} selectedMatakuliah={selectedMatakuliah} />
    </>
  );
};
export default Matakuliah;