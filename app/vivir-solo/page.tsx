import { redirect } from "next/navigation";

/** URL histórica: redirige a la ruta bajo /herramientas. */
export default function LegacyVivirSoloPage() {
  redirect("/herramientas/vivir-solo");
}
