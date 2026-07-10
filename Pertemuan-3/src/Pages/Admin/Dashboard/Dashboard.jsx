import React from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { useChartData } from "@/Utils/Hooks/useChart";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1"];

const Dashboard = () => {
  const { data = {}, isLoading } = useChartData();
  
  const {
    students = [], genderRatio = [], registrations = [],
    gradeDistribution = [], lecturerRanks = []
  } = data;

  if (isLoading) return <div className="p-6 text-center font-bold text-gray-600">Memuat data statistik...</div>;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 min-h-screen">
      
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-bold mb-4 text-center">Mahasiswa per Fakultas</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={students}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="faculty" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-bold mb-4 text-center">Rasio Gender Mahasiswa</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={genderRatio} dataKey="count" nameKey="gender" cx="50%" cy="50%" outerRadius={100} label>
              {genderRatio.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-bold mb-4 text-center">Tren Pendaftaran (Tahunan)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={registrations}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#82ca9d" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-bold mb-4 text-center">Sebaran Nilai per Jurusan</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={gradeDistribution}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <PolarRadiusAxis />
            <Radar name="Nilai A" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            <Radar name="Nilai B" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.4} />
            <Radar name="Nilai C" dataKey="C" stroke="#ffc658" fill="#ffc658" fillOpacity={0.3} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow md:col-span-2">
        <h3 className="text-lg font-bold mb-4 text-center">Distribusi Pangkat Dosen</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={lecturerRanks}>
            <defs>
              <linearGradient id="colorLecturer" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="rank" />
            <YAxis />
            <CartesianGrid strokeDasharray="3 3" />
            <Tooltip />
            <Area type="monotone" dataKey="count" stroke="#8884d8" fillOpacity={1} fill="url(#colorLecturer)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Dashboard;