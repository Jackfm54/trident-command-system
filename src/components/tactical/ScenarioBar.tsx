/**
 * Presenta escenarios y acciones de activar, detener, añadir contacto y clasificar; sus callbacks ejecutan la lógica en la consola padre.
 */

import { t as tr, translateText, useLanguage } from "@/lib/i18n";
import { Scenario } from "@/types/tactical";
import { Button } from "@/components/ui/button";
import { Square, Plus, Brain } from "lucide-react";

/**
 * Contrato del componente: los datos recibidos determinan lo mostrado y los callbacks on... notifican acciones al consumidor; las propiedades opcionales pueden omitirse.
 */
interface Props {
  scenarios: Scenario[];
  activeId: string | null;
  onActivate: (id: string) => void;
  onStop: () => void;
  onAddContact: () => void;
  onClassifyAll: () => void;
  running: boolean;
}

/**
 * Presenta escenarios y acciones de activar, detener, añadir contacto y clasificar; sus callbacks ejecutan la lógica en la consola padre.
 */
export function ScenarioBar({
  scenarios,
  activeId,
  onActivate,
  onStop,
  onAddContact,
  onClassifyAll,
  running,
}: Props) {
  useLanguage();
  return (
    <div className="hud-panel p-3 flex flex-wrap items-center gap-2">
      <span className="hud-label mr-2">{tr("Escenarios")}</span>
      {scenarios.map((s) => {
        const active = s.id === activeId;
        return (
          <button
            key={s.id}
            onClick={() => onActivate(s.id)}
            className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all ${
              active
                ? "bg-primary text-primary-foreground border-primary shadow-glow-amber"
                : "border-border text-foreground hover:border-accent hover:text-accent"
            }`}
          >
            {translateText(s.name)}
          </button>
        );
      })}
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onAddContact}
          disabled={!activeId}
          className="font-mono uppercase"
        >
          <Plus className="w-3 h-3 mr-1" /> {tr("Contacto")}{" "}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onClassifyAll}
          disabled={!activeId}
          className="font-mono uppercase border-accent/60 text-accent hover:bg-accent/10"
        >
          <Brain className="w-3 h-3 mr-1" /> {tr("IA Auto")}{" "}
        </Button>
        {running ? (
          <Button
            variant="destructive"
            size="sm"
            onClick={onStop}
            className="font-mono uppercase"
          >
            <Square className="w-3 h-3 mr-1" /> {tr("Parar")}{" "}
          </Button>
        ) : (
          <span className="text-xs font-mono text-muted-foreground">
            {tr("Seleccione escenario")}
          </span>
        )}
      </div>
    </div>
  );
}
