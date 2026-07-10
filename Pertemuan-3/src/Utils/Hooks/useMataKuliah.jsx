import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllMatakuliah, storeMatakuliah, updateMatakuliah, deleteMatakuliah } from "@/Utils/Apis/MatakuliahApi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";

export const useMataKuliah = (query = {}) =>
  useQuery({
    queryKey: ["mata-kuliah", query],
    queryFn: () => getAllMatakuliah(query),
    select: (res) => ({
      data: res?.data ?? [],
      total: parseInt(res.headers["x-total-count"] ?? "0", 10),
    }),
    keepPreviousData: true,
  });

export const useStoreMatakuliah = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: storeMatakuliah,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["mata-kuliah"] }); toastSuccess("Matkul berhasil ditambah!"); },
    onError: () => toastError("Gagal menambah matkul"),
  });
};

export const useUpdateMatakuliah = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateMatakuliah(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["mata-kuliah"] }); toastSuccess("Matkul diperbarui!"); },
    onError: () => toastError("Gagal update matkul"),
  });
};

export const useDeleteMatakuliah = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteMatakuliah,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["mata-kuliah"] }); toastSuccess("Matkul dihapus!"); },
    onError: () => toastError("Gagal hapus matkul"),
  });
};