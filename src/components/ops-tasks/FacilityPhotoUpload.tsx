import { useId, useRef } from "react";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  MAX_FACILITY_PHOTOS,
  validateFacilityPhoto,
} from "@/lib/facilityRequestPhotos";

interface Props {
  photos: File[];
  onChange: (photos: File[]) => void;
  disabled?: boolean;
}

export function FacilityPhotoUpload({ photos, onChange, disabled }: Props) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const addPhotos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files || []);
    if (photos.length + selected.length > MAX_FACILITY_PHOTOS) {
      toast.error(`You can attach up to ${MAX_FACILITY_PHOTOS} photos.`);
    } else {
      try {
        selected.forEach(validateFacilityPhoto);
        onChange([...photos, ...selected]);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Could not add that photo.");
      }
    }
    event.target.value = "";
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>Photos of the issue (optional)</Label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/heic,.jpg,.jpeg,.png,.webp,.gif,.heic"
        multiple
        disabled={disabled || photos.length >= MAX_FACILITY_PHOTOS}
        onChange={addPhotos}
        className="sr-only"
      />
      <Button type="button" variant="outline" className="w-full border-dashed" disabled={disabled || photos.length >= MAX_FACILITY_PHOTOS} asChild>
        <label htmlFor={inputId} className="cursor-pointer">
          <ImagePlus className="h-4 w-4 mr-2" />
          Take or choose photos
        </label>
      </Button>
      <p className="text-xs text-muted-foreground">
        Add up to {MAX_FACILITY_PHOTOS} photos, 10 MB each. Photos stay private and are visible to the facility team on click.
      </p>
      {photos.length > 0 && (
        <ul className="space-y-1.5 rounded-md border bg-muted/30 p-2">
          {photos.map((photo, index) => (
            <li key={`${photo.name}-${photo.lastModified}-${index}`} className="flex items-center gap-2 text-sm">
              <span className="min-w-0 flex-1 truncate">{photo.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{(photo.size / 1024 / 1024).toFixed(1)} MB</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                disabled={disabled}
                onClick={() => onChange(photos.filter((_, photoIndex) => photoIndex !== index))}
                aria-label={`Remove ${photo.name}`}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
