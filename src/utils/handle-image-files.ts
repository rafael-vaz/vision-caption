import { toast } from "react-toastify";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/bmp",
];

export function handleImageFiles(file: File): File | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    toast.error(
      "Formato de imagem não suportado. Use JPG, PNG, GIF, WEBP ou BMP.",
    );
    return null;
  }
  if (file.size > MAX_FILE_SIZE) {
    toast.error("O arquivo excede o tamanho máximo de 5MB.");
    return null;
  }
  toast.success("Imagem válida selecionada.");
  return file;
}
