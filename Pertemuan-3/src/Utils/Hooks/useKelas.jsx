import { useQuery } from "@tanstack/react-query";
import { getAllKelas } from "@/Utils/Apis/KelasApi"; // Pastikan path import ini sesuai

export const useKelas = () =>
  useQuery({
    queryKey: ["kelas"],
    queryFn: getAllKelas,
    select: (res) => res?.data ?? [],
  });