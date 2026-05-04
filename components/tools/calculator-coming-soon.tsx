import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CalculatorComingSoon() {
  return (
    <Card className="border-zinc-200/80 dark:border-white/10">
      <CardHeader className="mb-0">
        <CardTitle className="text-base">Próximos pasos</CardTitle>
        <CardDescription className="text-base leading-relaxed">
          Aquí conectaremos inputs y resultados con la misma claridad que el resto de Salary.io.
          Mientras tanto puedes explorar la navegación entre calculadoras o probar{" "}
          <strong className="font-medium text-zinc-800 dark:text-zinc-200">Vivir solo</strong>, ya
          disponible con datos y gráfica.
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
