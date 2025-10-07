
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ActionType = 'standardize' | 'fillEmpty';

interface ModalProps {
  isOpen: boolean;
  actionType: ActionType | null;
  columns: string[];
  onClose: () => void;
  onConfirmStandardize: (column: string) => void;
  onConfirmFillEmpty: (column: string, fillValue: string) => void;
}

export default function CleaningActionModal({ 
    isOpen, actionType, columns, onClose, 
    onConfirmStandardize, onConfirmFillEmpty 
}: ModalProps) {
  const [selectedColumn, setSelectedColumn] = useState('');
  const [fillValue, setFillValue] = useState('');
  
  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setSelectedColumn('');
      setFillValue('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const renderContent = () => {
    switch(actionType) {
      case 'standardize':
        return (
            <div className="space-y-2">
                <Label>Coluna para Padronizar</Label>
                <Select onValueChange={setSelectedColumn} value={selectedColumn}>
                    <SelectTrigger><SelectValue placeholder="Selecione a coluna..." /></SelectTrigger>
                    <SelectContent>{columns.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
            </div>
        );
      case 'fillEmpty':
        return (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Coluna para Preencher</Label>
                    <Select onValueChange={setSelectedColumn} value={selectedColumn}>
                        <SelectTrigger><SelectValue placeholder="Selecione a coluna..." /></SelectTrigger>
                        <SelectContent>{columns.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fillValue">Preencher com o valor</Label>
                    <Input id="fillValue" value={fillValue} onChange={(e) => setFillValue(e.target.value)} placeholder="Ex: 0, N/A, etc." />
                </div>
            </div>
        );
      default:
        return <p>Ação não reconhecida.</p>;
    }
  }

  const handleConfirm = () => {
    if (!selectedColumn) return;
    if (actionType === 'standardize') onConfirmStandardize(selectedColumn);
    if (actionType === 'fillEmpty') onConfirmFillEmpty(selectedColumn, fillValue);
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-in fade-in-0">
      <Card className="w-full max-w-md animate-in zoom-in-95">
        <CardHeader>
          <CardTitle>Configurar Ação de Limpeza</CardTitle>
        </CardHeader>
        <CardContent>{renderContent()}</CardContent>
        <CardFooter className="justify-end space-x-2">
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleConfirm} disabled={!selectedColumn}>Aplicar Transformação</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
