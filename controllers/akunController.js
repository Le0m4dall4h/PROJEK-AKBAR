// controllers/akunController.js
import { akun } from "../data/akun.js";
import { hashPassword } from "../helpers/password.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

const isValidEmail = (email) => {
  if (typeof email !== "string") return false;
  return EMAIL_REGEX.test(email.trim());
};

const sanitasiAkun = ({ password, ...dataAman }) => dataAman;

export const getAkun = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Data akun berhasil ditemukan",
    data: akun.map(sanitasiAkun),
  });
};

export const tambahAkun = (req, res) => {
  const { nama, email, password, role } = req.body;

  if (!nama || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Nama, email, dan password wajib diisi",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Format email tidak valid",
    });
  }

  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return res.status(400).json({
      success: false,
      message: `Password minimal ${MIN_PASSWORD_LENGTH} karakter`,
    });
  }

  const emailBersih = email.trim().toLowerCase();
  const duplikat = akun.some((item) => item.email === emailBersih);
  if (duplikat) {
    return res.status(409).json({
      success: false,
      message: "Email sudah terdaftar",
    });
  }

  const akunBaru = {
    id: akun.length > 0 ? Math.max(...akun.map((item) => item.id)) + 1 : 1,
    nama: nama.trim(),
    email: emailBersih,
    password: hashPassword(password),
    role: role || "user",
  };

  akun.push(akunBaru);

  return res.status(201).json({
    success: true,
    message: "Akun berhasil ditambahkan",
    data: sanitasiAkun(akunBaru),
  });
};

export const ubahAkun = (req, res) => {
  const id = Number(req.params.id);
  const target = akun.find((item) => item.id === id);

  if (!target) {
    return res.status(404).json({
      success: false,
      message: "Akun tidak ditemukan",
    });
  }

  const { nama, email, password, role } = req.body;

  if (email !== undefined && !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Format email tidak valid",
    });
  }

  if (password !== undefined) {
    if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Password minimal ${MIN_PASSWORD_LENGTH} karakter`,
      });
    }
    target.password = hashPassword(password);
  }

  if (nama !== undefined) target.nama = nama.trim();
  if (email !== undefined) target.email = email.trim().toLowerCase();
  if (role !== undefined) target.role = role;

  return res.status(200).json({
    success: true,
    message: "Akun berhasil diperbarui",
    data: sanitasiAkun(target),
  });
};

export const hapusAkun = (req, res) => {
  const id = Number(req.params.id);
  const index = akun.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Akun tidak ditemukan",
    });
  }

  const [terhapus] = akun.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "Akun berhasil dihapus",
    data: sanitasiAkun(terhapus),
  });
};