import { useState } from "react";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { FACILITY_PHOTO_BUCKET } from "@/lib/facilityRequestPhotos";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  photoPaths?: string[] | null;
}

type OpenPhoto = {
  path: string;
  url: string;
  index: number;
};

export function FacilityRequestPhotos({ photoPaths }: Props) {
  const photos = photoPaths || [];
  const [loadingPath, setLoadingPath] = useState<string | null>(null);
  const [openPhoto, setOpenPhoto] = useState<OpenPhoto | null>(null);

  if (photos.length === 0) return null;

  const open = async (path: string, index: number) => {
    setLoadingPath(path);
    try {
      const { data, error } = await supabase.storage
        .from(FACILITY_PHOTO_BUCKET)
        .createSignedUrl(path, 300);
      if (error) throw error;
      setOpenPhoto({ path, url: data.signedUrl, index });
    } catch {
      toast.error("Could not open this photo. Please try again.");
    } finally {
      setLoadingPath(null);
    }
  };

  return (
    <>
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Attached photos ({photos.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {photos.map((path, index) => (
            <Button
              key={path}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => open(path, index)}
              disabled={loadingPath !== null}
            >
              {loadingPath === path ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ImageIcon className="mr-2 h-4 w-4" />
              )}
              View photo {index + 1}
            </Button>
          ))}
        </div>
      </div>

      <Dialog open={openPhoto !== null} onOpenChange={(isOpen) => !isOpen && setOpenPhoto(null)}>
        <DialogContent className="w-[95vw] max-w-5xl max-h-[92vh] overflow-y-auto">
          {openPhoto && (
            <>
              <DialogHeader>
                <DialogTitle>Request photo {openPhoto.index + 1} of {photos.length}</DialogTitle>
                <DialogDescription>Click Close or the X to return to the request.</DialogDescription>
              </DialogHeader>
              <div className="flex min-h-0 items-center justify-center rounded-md bg-muted/40 p-2">
                <img
                  src={openPhoto.url}
                  alt={`Facility request attachment ${openPhoto.index + 1}`}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpenPhoto(null)}>Close</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
