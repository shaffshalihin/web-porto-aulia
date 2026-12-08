import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "../data/profile";

/** Tombol "Unduh CV" hanya tampil bila PDF-nya ada di public/ (dicek saat build). */
export const hasCv = existsSync(join(process.cwd(), "public", profile.cvUrl));
