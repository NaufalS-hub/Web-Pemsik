import Button from "@/Pages/Admin/Components/Button";

const MahasiswaTable = ({ mahasiswa = [], openEditModal, onDelete, onDetail }) => {
  
  // handleDelete: panggil onDelete dengan parameter nim mahasiswa
  const handleDeleteLocal = (nim) => {
    onDelete(nim);
  };

  return (
    <table className="w-full text-sm text-gray-700">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="py-2 px-4 text-left">NIM</th>
          <th className="py-2 px-4 text-left">Nama</th>
          <th className="py-2 px-4 text-center">Status</th>
          <th className="py-2 px-4 text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {mahasiswa.map((mhs, index) => (
          <tr key={mhs.nim} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
            <td className="py-2 px-4">{mhs.nim}</td>
            <td className="py-2 px-4">{mhs.nama}</td>
            <td className="py-2 px-4 text-center">
              <span className={`px-2 py-1 rounded text-xs text-white ${mhs.status ? "bg-green-500" : "bg-red-500"}`}>
                {mhs.status ? "Aktif" : "Non-Aktif"}
              </span>
            </td>
            <td className="py-2 px-4 text-center space-x-2">
              <Button size="sm" onClick={() => onDetail(mhs.nim)}>
                Detail
              </Button>
              {/* untuk edit panggil openEditModal dengan parameter mahasiswa */}
              <Button size="sm" variant="warning" onClick={() => openEditModal(mhs)}>
                Edit
              </Button>
              <Button size="sm" variant="danger" onClick={() => handleDeleteLocal(mhs.nim)}>
                Hapus
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MahasiswaTable;