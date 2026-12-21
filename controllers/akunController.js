import { akun } from "../data/akun.js";
export const getAkun = (req, res) => {
    res.json({
        success: true,
        message: "Data akun berhasil ditemukan",
        data: akun.map(({ password, ...data }) => data)
    });
};

export const tambahAkun = (req, res) => {
    const { nama, email, password, role } = req.body;
    if (!nama || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Nama, email, dan password wajib diisi"
        });
    }
    const emailTerdaftar = akun.find((item) => item.email === email);
    if (emailTerdaftar) {
        return res.status(400).json({
            success: false,
            message: "Email sudah terdaftar"
        });
    }
    const dataBaru = {
        id: akun.length > 0
            ? Math.max(...akun.map((item) => item.id)) + 1
            : 1,
        nama,
        email,
        password,
        role: role || "user"
    };
    akun.push(dataBaru);
    res.status(201).json({
        success: true,
        message: "Akun berhasil ditambahkan",
        data: {
            id: dataBaru.id,
            nama: dataBaru.nama,
            email: dataBaru.email,
            role: dataBaru.role
        }
    });
};

export const ubahAkun = (req, res) => {
    const id = Number(req.params.id);
    const dataAkun = akun.find((item) => item.id === id);
    if (!dataAkun) {
        return res.status(404).json({
            success: false,
            message: "Akun tidak ditemukan"
        });
    }

    const { nama, email, role } = req.body;
    if (email && akun.some((item) => item.email === email && item.id !== id)) {
        return res.status(400).json({
            success: false,
            message: "Email sudah digunakan akun lain"
        });
    }

    dataAkun.nama = nama ?? dataAkun.nama;
    dataAkun.email = email ?? dataAkun.email;
    dataAkun.role = role ?? dataAkun.role;
    res.json({
        success: true,
        message: "Akun berhasil diubah",
        data: {
            id: dataAkun.id,
            nama: dataAkun.nama,
            email: dataAkun.email,
            role: dataAkun.role
        }
    });
};

export const hapusAkun = (req, res) => {
    const id = Number(req.params.id);
    const index = akun.findIndex((item) => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Akun tidak ditemukan"
        });
    }

    const akunDihapus = akun.splice(index, 1);
    res.json({
        success: true,
        message: "Akun berhasil dihapus",
        data: {
            id: akunDihapus[0].id,
            nama: akunDihapus[0].nama,
            email: akunDihapus[0].email
        }
    });
};