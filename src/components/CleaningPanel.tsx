import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Layers, CaseLower, Eraser, Replace, Download } from "lucide-react";

export function CleaningPanel() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Ações de Limpeza</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col h-full">
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
            <Layers className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Remover Linhas Duplicadas</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
            <CaseLower className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Padronizar Texto (minúsculas)</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
            <Eraser className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Preencher Valores Vazios</span>
          </Button>
          <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
            <Replace className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Encontrar e Substituir</span>
          </Button>
        </div>

        <Separator className="my-6" />

        <div className="flex-grow">
          <h3 className="text-lg font-semibold mb-4">Histórico de Ações</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                1
              </div>
              <span className="text-foreground">Linhas duplicadas removidas.</span>
            </li>
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <Button className="w-full text-lg py-6" size="lg">
            <Download className="mr-2 h-5 w-5" />
            Exportar CSV Limpo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
