
"use client";

import { useState } from "react";
import Papa from 'papaparse';
import { FileDropzone } from "@/components/FileDropzone";
import { DataTable } from "@/components/DataTable";
import { CleaningPanel } from "@/components/CleaningPanel";
import CleaningActionModal from "@/components/CleaningActionModal";

type ActionType = 'standardize' | 'fillEmpty';

export default function Home() {
  const [originalData, setOriginalData] = useState<any[] | null>(null);
  const [currentData, setCurrentData] = useState<any[] | null>(null);
  const [columns, setColumns] = useState<{ key: string; header: string }[]>([]);
  const [fileName, setFileName] = useState('');
  const [actionHistory, setActionHistory] = useState<string[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAction, setActiveAction] = useState<ActionType | null>(null);

  const openModal = (action: ActionType) => {
    setActiveAction(action);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveAction(null);
  };

  const handleDataLoaded = (parsedData: any[], name: string) => {
    if (parsedData.length > 0) {
      const firstRow = parsedData[0];
      const generatedColumns = Object.keys(firstRow).map((key) => ({
        key: key,
        header: key.charAt(0).toUpperCase() + key.slice(1),
      }));
      setColumns(generatedColumns);
    }
    setOriginalData(parsedData);
    setCurrentData(parsedData);
    setFileName(name);
    setActionHistory([]);
  };

  const handleRemoveDuplicates = () => {
    if (!currentData) return;

    const uniqueRowsAsStrings = new Set(currentData.map(row => JSON.stringify(row)));
    const uniqueData = Array.from(uniqueRowsAsStrings).map(rowString => JSON.parse(rowString));

    setCurrentData(uniqueData);
    setActionHistory(prev => [...prev, 'Linhas duplicadas removidas']);
  };

  const handleStandardizeText = (column: string) => {
    if (!currentData) return;
    const newData = currentData.map(row => ({
      ...row,
      [column]: typeof row[column] === 'string' ? row[column].toLowerCase() : row[column],
    }));
    setCurrentData(newData);
    setActionHistory(prev => [...prev, `Texto da coluna '${column}' padronizado para minúsculas`]);
    closeModal();
  };

  const handleFillEmpty = (column: string, fillValue: string) => {
    if (!currentData) return;
    const newData = currentData.map(row => {
      if (row[column] === null || row[column] === undefined || row[column] === '') {
        return { ...row, [column]: fillValue };
      }
      return row;
    });
    setCurrentData(newData);
    setActionHistory(prev => [...prev, `Valores vazios na coluna '${column}' preenchidos com '${fillValue}'`]);
    closeModal();
  };

  const handleExportCsv = () => {
    if (!currentData) return;
    const csv = Papa.unparse(currentData);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `dados_limpos_${fileName}`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-screen-xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            Zanvexis - Limpador de Dados
          </h1>
        </header>

        {!currentData ? (
          <FileDropzone onDataLoaded={handleDataLoaded} />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-grow">
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Exibindo dados de:{" "}
                  <span className="font-semibold text-foreground">
                    {fileName}
                  </span>{" "}
                  (Original: {originalData?.length} linhas | Atual: {currentData?.length} linhas)
                </p>
                <DataTable columns={columns} data={currentData} />
              </div>
            </div>

            <aside className="w-full lg:w-96 flex-shrink-0">
              <CleaningPanel 
                onRemoveDuplicates={handleRemoveDuplicates}
                onStandardize={() => openModal('standardize')}
                onFillEmpty={() => openModal('fillEmpty')}
                onExport={handleExportCsv}
                actionHistory={actionHistory}
                hasData={!!currentData}
              />
            </aside>
          </div>
        )}
      </div>

      <CleaningActionModal
        isOpen={isModalOpen}
        actionType={activeAction}
        columns={columns.map(c => c.key)}
        onClose={closeModal}
        onConfirmStandardize={handleStandardizeText}
        onConfirmFillEmpty={handleFillEmpty}
      />
    </main>
  );
}
