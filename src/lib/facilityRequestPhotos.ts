import { supabase } from "@/integrations/supabase/client";

export const FACILITY_PHOTO_BUCKET = "facility-request-photos";
export const MAX_FACILITY_PHOTOS = 5;
export const MAX_FACILITY_PHOTO_SIZE = 10 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif", "heic"];

function fileExtension(fileName: string) {
  return fileName.split(".").pop()?.toLowerCase() || "";
}

export function validateFacilityPhoto(file: File) {
  const extension = fileExtension(file.name);
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    throw new Error(`${file.name} is not a supported image. Use JPG, PNG, WEBP, GIF or HEIC.`);
  }
  if (file.size > MAX_FACILITY_PHOTO_SIZE) {
    throw new Error(`${file.name} is larger than 10 MB.`);
  }
}

export async function uploadFacilityRequestPhotos(files: File[], hub: string): Promise<string[]> {
  if (files.length > MAX_FACILITY_PHOTOS) {
    throw new Error(`You can attach up to ${MAX_FACILITY_PHOTOS} photos.`);
  }

  const paths: string[] = [];
  for (const file of files) {
    validateFacilityPhoto(file);
    const extension = fileExtension(file.name);
    const path = `${hub}/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage
      .from(FACILITY_PHOTO_BUCKET)
      .upload(path, file, { contentType: file.type || undefined });

    if (error) {
      throw new Error(`Could not upload ${file.name}. Please try again.`);
    }
    paths.push(path);
  }
  return paths;
}
