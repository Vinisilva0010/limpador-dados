
"use client";

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { UploadCloud } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from '@/hooks/use-toast';

type FileDropzoneProps = {
  onDataLoaded: (data: any[], fileName: string) => void;
};

export function FileDropzone({ onDataLoaded }: FileDropzoneProps) {
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.type !== 'text/csv') {
        toast({
            variant: "destructive",
            title: "Arquivo inválido",
            description: "Por favor, envie um arquivo no formato CSV.",
        });
        return;
      }

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          onDataLoaded(results.data, file.name);
        },
        error: (error: any) => {
            toast({
                variant: "destructive",
                title: "Erro ao processar o arquivo",
                description: error.message,
            });
        }
      });
    }
  }, [onDataLoaded, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    multiple: false
  });

  return (
    <Card
      {...getRootProps()}
      className={`border-2 border-dashed border-border bg-card hover:border-primary/50 hover:bg-muted/50 transition-all duration-300 cursor-pointer shadow-lg ${isDragActive ? 'border-primary bg-primary/10' : ''}`}
      role="button"
      aria-label="Upload a CSV file"
    >
      <CardContent className="flex flex-col items-center justify-center space-y-6 p-12 lg:p-24">
        <input {...getInputProps()} />
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-background border">
          <UploadCloud className="h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <div className="space-y-2 text-center">
        {isDragActive ? (
            <p className="text-xl font-semibold text-primary">Solte o arquivo aqui...</p>
        ) : (
            <>
                <p className="text-xl font-semibold text-foreground">
                    Arraste e solte um arquivo CSV aqui
                </p>
                <p className="text-sm text-muted-foreground">
                    ou clique para selecionar um arquivo do seu computador
                </p>
            </>
        )}
        </div>
      </CardContent>
    </Card>
  );
}
