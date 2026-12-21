// authController.js
import { akun } from "../data/akun.js";
import { cekPassword } from "../helpers/password.js";

// POST
export const login = (req, res) => {
  // ngambil email & PW dari request
  const { email, password } = req.body;

  // meriksa kelengapan data
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email dan password wajib diisi",
    });
  }


// nyari akun brdasarkan emaol
const dataAkun = akun.find((item) => item.email === email);

// kalo akun tidak ditemukan
if (!dataAkun) {
  return res.status(401).json({
    success: false,
    message: "Email atau Password salah",
  });
}

// meriksa PW
const passwordBenar = cekPassword(password, dataAkun.password)

// kalo PW salah
if(!passwordBenar) {
    return res.status(401).json({
    success: false,
    message: "Email atau Password salah",
  });
}

// kalo logi berhasil
res.json({
        success: true,
        message: "Login berhasil",
        data: {
            id: dataAkun.id,
            nama: dataAkun.nama,
            email: dataAkun.email,
            role: dataAkun.role
        }
    });
};