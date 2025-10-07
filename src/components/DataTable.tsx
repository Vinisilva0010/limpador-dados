
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type DataRow = Record<string, any>;

interface DataTableProps {
  columns: { key: string; header: string }[];
  data: DataRow[];
}

export function DataTable({ columns, data }: DataTableProps) {
  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <div className="max-h-[60vh] overflow-y-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-card">
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col.key}>{col.header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((col) => (
                    <TableCell key={`${rowIndex}-${col.key}`}>
                      {String(row[col.key])}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <p className="text-lg font-medium">Nenhum dado para exibir.</p>
                    <p className="text-muted-foreground">
                      O conteúdo do seu arquivo CSV aparecerá aqui após o upload.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
