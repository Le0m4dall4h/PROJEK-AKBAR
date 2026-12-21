import express from "express";

import {
  getAkun,
  tambahAkun,
  ubahAkun,
  hapusAkun,
} from "../controllers/akunController.js";

const router = express.Router();

router.get("/", getAkun);
router.post("/", tambahAkun);
router.put("/:id", ubahAkun);
router.delete("/:id", hapusAkun);

export default router;
