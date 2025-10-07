"use client";

import { UploadCloud } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type FileDropzoneProps = {
  onFileDrop: () => void;
};

export function FileDropzone({ onFileDrop }: FileDropzoneProps) {
  // For this static version, we just trigger the callback on click.
  // A real implementation would use react-dropzone or similar.
  return (
    <Card
      className="border-2 border-dashed border-border bg-card hover:border-primary/50 hover:bg-muted/50 transition-all duration-300 cursor-pointer shadow-lg"
      onClick={onFileDrop}
      role="button"
      aria-label="Upload a CSV file"
    >
      <CardContent className="flex flex-col items-center justify-center space-y-6 p-12 lg:p-24">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-background border">
          <UploadCloud className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <div className="space-y-2 text-center">
          <p className="text-xl font-semibold text-foreground">
            Arraste e solte um arquivo CSV aqui
          </p>
          <p className="text-sm text-muted-foreground">
            ou clique para selecionar um arquivo do seu computador
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
