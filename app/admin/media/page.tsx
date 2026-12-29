"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { createClient } from "@/utils/supabase/client";
import { Copy, Trash2, UploadCloud } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type MediaFile = {
  id: string | null;
  name: string;
  url: string;
};

export default function AdminMedia() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFiles = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase.storage.from("media").list();
    if (!error && data) {
      const filesWithUrls = data
        .filter((f) => f.name !== ".emptyFolderPlaceholder")
        .map((file) => ({
          id: file.id,
          name: file.name,
          url: supabase.storage.from("media").getPublicUrl(file.name).data
            .publicUrl,
        }));
      setFiles(filesWithUrls);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const supabase = createClient();
    supabase.storage
      .from("media")
      .list()
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data) {
          const filesWithUrls = data
            .filter((f) => f.name !== ".emptyFolderPlaceholder")
            .map((file) => ({
              id: file.id,
              name: file.name,
              url: supabase.storage.from("media").getPublicUrl(file.name).data
                .publicUrl,
            }));
          setFiles(filesWithUrls);
        }
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setLoading(true);
    const supabase = createClient();
    const file = e.target.files[0];
    const fileExt = file.name.split(".").pop() || "png";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;

    await supabase.storage.from("media").upload(fileName, file);
    await loadFiles();
  };

  const handleDelete = async (name: string) => {
    setLoading(true);
    const supabase = createClient();
    await supabase.storage.from("media").remove([name]);
    await loadFiles();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Media Library</h1>
        <div>
          <Label
            htmlFor="upload-media"
            className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md inline-flex items-center gap-2"
          >
            <UploadCloud className="h-4 w-4" />
            Upload File
          </Label>
          <input
            id="upload-media"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleUpload}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-zinc-500">Loading media...</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {files.map((file) => (
            <div
              key={file.id || file.name}
              className="relative group rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900/50 aspect-square"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={file.url}
                alt={file.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigator.clipboard.writeText(file.url)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(file.name)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
          {files.length === 0 && (
            <div className="col-span-full text-center py-12 text-zinc-500">
              No media files found. Upload some images to get started.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
