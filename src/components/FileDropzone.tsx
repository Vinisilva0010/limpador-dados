
"use client";

import { UploadCloud } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Mock data to simulate a CSV file upload
const mockData = [
  { id: 1, product: 'Laptop', date: '2024-01-15', value: 1200, status: 'Completed' },
  { id: 2, product: 'Mouse', date: '2024-01-16', value: 25, status: 'Completed' },
  { id: 3, product: 'Keyboard', date: '2024-01-17', value: 75, status: 'Pending' },
  { id: 1, product: 'Laptop', date: '2024-01-15', value: 1200, status: 'Completed' }, // Duplicate
  { id: 4, product: 'Monitor', date: '2024-01-18', value: 300, status: 'Completed' },
  { id: 5, product: 'Webcam', date: '2024-01-19', value: 50, status: 'Cancelled' },
  { id: 2, product: 'Mouse', date: '2024-01-16', value: 25, status: 'Completed' }, // Duplicate
  { id: 6, product: 'Headset', date: '2024-01-20', value: 100, status: 'Completed' },
];
const mockFileName = "relatorio_vendas.csv";

type FileDropzoneProps = {
  onDataLoaded: (data: any[], fileName: string) => void;
};

export function FileDropzone({ onDataLoaded }: FileDropzoneProps) {
  const handleFileDrop = () => {
    // In a real implementation, you would parse the dropped file here.
    // For now, we just use the mock data.
    onDataLoaded(mockData, mockFileName);
  };

  return (
    <Card
      className="border-2 border-dashed border-border bg-card hover:border-primary/50 hover:bg-muted/50 transition-all duration-300 cursor-pointer shadow-lg"
      onClick={handleFileDrop}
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
