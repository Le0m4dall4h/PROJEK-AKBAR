// password.js
import bcrypt from "bcrypt"

// ngubah PW menjadi hash 
export const hashPassword = (password) => {
    return bcrypt.hashPassword(password,10)
}

//meriksa PW dengan hash
export const cekPassword = (password, hash) => {
    return bcrypt.compareSync(password, hash)
}