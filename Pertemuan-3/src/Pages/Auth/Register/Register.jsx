import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "@/Utils/Apis/AuthApi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import Input from "@/Pages/Auth/Components/Input"; 
import Label from "@/Pages/Auth/Components/Label";
import Button from "@/Pages/Auth/Components/Button";
import Card from "@/Pages/Auth/Components/Card";
import Heading from "@/Pages/Auth/Components/Heading";
import Form from "@/Pages/Auth/Components/Form";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toastSuccess("Registrasi berhasil! Silakan Login.");
      navigate("/");
    } catch (err) {
      toastError(err.message);
    }
  };

  return (
    <Card className="max-w-md mt-10 mx-auto">
      <Heading as="h2">Registrasi Akun Baru</Heading>
      <Form onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="name">Nama Lengkap</Label>
          <Input type="text" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input type="email" name="email" value={form.email} onChange={handleChange} required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input type="password" name="password" value={form.password} onChange={handleChange} required />
        </div>
        <Button type="submit" className="w-full mt-4">Daftar Sekarang</Button>
      </Form>
      <p className="text-center mt-4 text-sm text-gray-600">
        Sudah punya akun? <Link to="/" className="text-blue-600 hover:underline">Login di sini</Link>
      </p>
    </Card>
  );
};

export default Register;