import React, { useEffect, useState } from "react";
import { getAllUsers, updateUser } from "@/Utils/Apis/UserApi";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import UserModal from "./UserModal";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmUpdate } from "@/Utils/Helpers/SwalHelpers";

const User = () => {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = () => {
    getAllUsers().then((res) => setUsers(res.data)).catch(console.error);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleUpdateUser = (updatedData) => {
    confirmUpdate(() => {
      updateUser(updatedData.id, updatedData)
        .then(() => {
          toastSuccess("Role & Permission berhasil diperbarui!");
          setIsModalOpen(false);
          fetchUsers(); // Refresh tabel
        })
        .catch((err) => toastError("Gagal update user: " + err.message));
    });
  };

  return (
    <Card>
      <Heading>Manajemen User</Heading>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm text-gray-700 border-collapse border border-gray-300">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="border py-2 px-4">Nama</th>
              <th className="border py-2 px-4">Email</th>
              <th className="border py-2 px-4">Role</th>
              <th className="border py-2 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                <td className="border py-2 px-4">{u.name}</td>
                <td className="border py-2 px-4">{u.email}</td>
                <td className="border py-2 px-4 text-center capitalize font-semibold">{u.role}</td>
                <td className="border py-2 px-4 text-center">
                  <Button size="sm" variant="warning" onClick={() => handleEditClick(u)}>Ubah Akses</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserModal
        isModalOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedUser={selectedUser}
        onSubmit={handleUpdateUser}
      />
    </Card>
  );
};

export default User;