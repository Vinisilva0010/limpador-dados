
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Layers, CaseLower, Eraser, Replace, Download } from "lucide-react";

interface CleaningPanelProps {
  onRemoveDuplicates: () => void;
  onStandardize: () => void;
  onFillEmpty: () => void;
  onExport: () => void;
  actionHistory: string[];
  hasData: boolean;
}

export function CleaningPanel({ 
  onRemoveDuplicates, 
  onStandardize,
  onFillEmpty,
  onExport,
  actionHistory,
  hasData 
}: CleaningPanelProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Ações de Limpeza</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col h-full">
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3" onClick={onRemoveDuplicates}>
            <Layers className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Remover Linhas Duplicadas</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3" onClick={onStandardize}>
            <CaseLower className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Padronizar Texto</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3" onClick={onFillEmpty}>
            <Eraser className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Preencher Valores Vazios</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3" disabled>
            <Replace className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Encontrar e Substituir (em breve)</span>
          </Button>
        </div>

        <Separator className="my-6" />

        <div className="flex-grow">
          <h3 className="text-lg font-semibold mb-4">Histórico de Ações</h3>
          {actionHistory.length > 0 ? (
            <ul className="space-y-3 text-sm">
              {actionHistory.map((action, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                    {index + 1}
                  </div>
                  <span className="text-foreground">{action}</span>
                </li>
              ))}
            </ul>
          ) : (
             <p className="text-sm text-muted-foreground">Nenhuma ação aplicada ainda.</p>
          )}
        </div>

        <div className="mt-auto pt-6">
          <Button className="w-full text-lg py-6" size="lg" disabled={!hasData} onClick={onExport}>
            <Download className="mr-2 h-5 w-5" />
            Exportar CSV Limpo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
