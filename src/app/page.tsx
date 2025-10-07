"use client";

import { useState } from "react";
import { FileDropzone } from "@/components/FileDropzone";
import { DataTable } from "@/components/DataTable";
import { CleaningPanel } from "@/components/CleaningPanel";

// Mock data for DataTable columns, as per the request
const columns = [
  { key: "id", header: "ID" },
  { key: "product", header: "Produto" },
  { key: "date", header: "Data Venda" },
  { key: "value", header: "Valor" },
  { key: "status", header: "Status" },
];

export default function Home() {
  const [isFileUploaded, setIsFileUploaded] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-screen-xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            Zanvexis - Limpador de Dados
          </h1>
        </header>

        {!isFileUploaded ? (
          <FileDropzone onFileDrop={() => setIsFileUploaded(true)} />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-grow">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Exibindo dados de:{" "}
                  <span className="font-semibold text-foreground">
                    relatorio_vendas.csv
                  </span>{" "}
                  (Original: 100 linhas | Atual: 95 linhas)
                </p>
                <DataTable columns={columns} data={[]} />
              </div>
            </div>

            <aside className="w-full lg:w-96 flex-shrink-0">
              <CleaningPanel />
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
