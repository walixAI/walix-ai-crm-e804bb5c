import { Fragment, useEffect, useMemo, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Phone, PhoneIncoming, PhoneOutgoing, Clock, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CallCampaignsTab from "@/components/calls/CallCampaignsTab";
import CallAnalysisDialog from "@/components/calls/CallAnalysisDialog";
import { CallsByAdvisorTable, type SortKey } from "@/components/calls/CallsByAdvisorTable";
import { Button } from "@/components/ui/button";
import { Sparkles, ChevronDown } from "lucide-react";
import { isEffectiveCall } from "@/lib/activities/consolidateCalls";
import { isMissedInbound } from "@/lib/activities/inboundCalls";
import { readAllPages } from "@/lib/queries/paginate";
import { resolvePeriodRange } from "@/lib/queries/reports";
import { buildCallsReport, buildCallsReportCSV, filterCallsByAdvisor, formatCallMinutes, type CallsReportRow } from "@/lib/reports/callsReport";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { downloadCSV } from "@/lib/reports/exportCsv";
import { PeriodPicker } from "@/components/reports/PeriodPicker";
import { periodLabel, type PeriodValue } from "@/lib/reports/filters";
import { useTenant } from "@/lib/queries/tenant";
import { AgentStatusTab } from "@/components/agent-status/AgentStatusTab";
import { isRecordingDownloadable } from "../../../supabase/functions/_shared/call-recording";
import { CallRecordingButton } from "@/components/calls/CallRecordingButton";
import { IncomingPhonePreference } from "@/components/calls/IncomingPhonePreference";
import { CallHangupDetails } from "@/components/calls/CallHangupDetails";

const STATUS_LABEL: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  queued: { label: "En cola", variant: "outline" },
  ringing: { label: "Sonando", variant: "outline" },
  answered: { label: "En curso", variant: "default" },
  completed: { label: "Completada", variant: "default" },
  no_answer: { label: "Sin respuesta", variant: "secondary" },
  busy: { label: "Ocupado", variant: "secondary" },
  voicemail: { label: "Buzón", variant: "secondary" },
  failed: { label: "Fallida", variant: "destructive" },
};

export default function Calls() {
  const { activeTenantId } = useAuth();
  const { data: tenant } = useTenant();
  const [q, setQ] = useState("");
  const [view, setView] = useState("historial");
  const [analysisCall, setAnalysisCall] = useState<any | null>(null);
  const [period, setPeriod] = useState<PeriodValue>({ preset: "month" });
  const [allTime, setAllTime] = useState(false);
  const [advisor, setAdvisor] = useState("all");
  useEffect(() => { setAdvisor("all"); }, [activeTenantId]);
  const [sortKey, setSortKey] = useState<SortKey>("outboundTotal");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const { data: calls, isLoading, isError } = useQuery({
    queryKey: ["calls", activeTenantId, allTime, period.preset, period.from ?? null, period.to ?? null],
    enabled: !!activeTenantId,
    refetchInterval: analysisCall ? 2500 : 15000,
    queryFn: async () => {
      if (!activeTenantId) return [];
      // Las fechas relativas se resuelven dentro de la consulta, no antes de reintentar.
      const { from, to } = resolvePeriodRange(period);
      const rows = await readAllPages((pageFrom, pageTo) => {
        let query = supabase
        .from("calls")
        .select("id, direction, status, to_number, from_number, duration_seconds, answered_at, ended_at, hangup_by, hangup_at, recording_url, user_id, outcome, notes, created_at, contact_id, deal_id, transcript, ai_summary, ai_suggestions, contacts(name)")
        .eq("tenant_id", activeTenantId)
        ;
        if (!allTime) query = query.gte("created_at", from.toISOString()).lte("created_at", to.toISOString());
        return query
        .order("created_at", { ascending: false })
        .order("id")
        .range(pageFrom, pageTo);
      });
      const ids = [...new Set(rows.flatMap((c) => c.user_id ? [c.user_id] : []))];
      const names = new Map<string, string | null>();
      for (let start = 0; start < ids.length; start += 100) {
        const { data, error } = await supabase.from("profiles").select("id,full_name").in("id", ids.slice(start, start + 100));
        if (error) throw error;
        data?.forEach((p) => names.set(p.id, p.full_name));
      }
      return rows.map((c) => ({ ...c, advisorName: c.user_id ? names.get(c.user_id) ?? "Asesor asignado" : "Grupo de recepción · sin asignar" }));
    },
  });

  const availableRows = (calls ?? []) as CallsReportRow[];
  const advisors = useMemo(() => buildCallsReport(availableRows).byAdvisor, [calls]);
  const rows = useMemo(() => filterCallsByAdvisor(availableRows, advisor), [calls, advisor]);
  const report = useMemo(() => buildCallsReport(rows), [rows]);

  const missed = rows.filter((c) => isMissedInbound(c));

  const filtered = rows.filter((c) => {
    if (view === "perdidas" && !isMissedInbound(c)) return false;
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return (
      c.to_number?.toLowerCase().includes(s) ||
      c.from_number?.toLowerCase().includes(s) ||
      (c as any).contacts?.name?.toLowerCase().includes(s) ||
      c.outcome?.toLowerCase().includes(s)
    );
  });

  const exportCSV = () => {
    const name = `llamadas-${period.preset}-${new Date().toISOString().slice(0, 10)}.csv`;
    downloadCSV(name, buildCallsReportCSV(report, rows, { periodLabel: allTime ? "Todo el historial" : periodLabel(period), tenantName: tenant?.name ?? null }));
  };

  return (
    <div className="p-6 max-w-full space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Phone className="h-6 w-6 text-primary" /> Llamadas
          </h1>
          <p className="text-sm text-muted-foreground">Historial y desempeño de llamadas de tu equipo</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Switch id="calls-all-time" checked={allTime} onCheckedChange={setAllTime} />
            <Label htmlFor="calls-all-time">Todo el historial</Label>
          </div>
          {!allTime && <PeriodPicker value={period} onChange={setPeriod} />}
          <Button size="sm" variant="outline" onClick={exportCSV} disabled={rows.length === 0}>
            <Download className="mr-1.5 h-4 w-4" /> Exportar CSV
          </Button>
        </div>
      </div>

      <Input
        placeholder="Buscar por número, contacto o resultado…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="w-full"
      />

      <IncomingPhonePreference />

      <section aria-label="Minutos de llamadas" className="space-y-3 border-y border-border py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-semibold"><Clock className="h-4 w-4 text-primary" /> Minutos de llamadas</h2>
          <Select value={advisor} onValueChange={setAdvisor}>
            <SelectTrigger aria-label="Responsable de llamadas" className="w-full sm:w-64"><SelectValue placeholder="Todos los responsables" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los responsables</SelectItem>
              {advisors.map((a) => <SelectItem key={a.key} value={a.key}>{a.advisorName}</SelectItem>)}
              {advisor !== "all" && !advisors.some((a) => a.key === advisor) && <SelectItem value={advisor}>Responsable sin llamadas en este periodo</SelectItem>}
            </SelectContent>
          </Select>
        </div>
        {isError ? <p className="text-sm text-destructive">No se pudieron cargar las llamadas. No hay un total disponible.</p> :
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[{ label: "Tiempo total", seconds: report.duration.totalSeconds }, { label: "Salientes", seconds: report.duration.outboundSeconds }, { label: "Entrantes", seconds: report.duration.inboundSeconds }].map((m) => (
              <div key={m.label} className="min-w-0">
                <div className="text-xs text-muted-foreground">{m.label}</div>
                {isLoading ? <Skeleton className="mt-1 h-8 w-36" /> : <div className="text-xl font-semibold tabular-nums break-words">{formatCallMinutes(m.seconds)}</div>}
              </div>
            ))}
          </div>}
        <p className="text-xs text-muted-foreground">{allTime ? "Todo el historial" : periodLabel(period)} · Duración reportada por el proveedor de telefonía.</p>
        {!isLoading && !isError && report.duration.missing > 0 && <p className="text-xs text-muted-foreground">{report.duration.missing} llamada(s) sin duración registrada, excluidas del tiempo acumulado.</p>}
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <PhoneOutgoing className="h-3.5 w-3.5" /> Llamadas salientes
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Marcadas", value: report.outbound.total, hint: "Llamadas iniciadas desde Walix" },
              { label: "Efectivas", value: report.outbound.effective, hint: "Contestaron y hubo conversación" },
              { label: "Tasa de conexión", value: `${report.outbound.rate}%`, hint: "Efectivas sobre todas las marcadas" },
              { label: "Intentos hasta conectar", value: report.outbound.perEffective, hint: "Promedio de intentos por cada llamada efectiva" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-border bg-background/40 p-2.5" title={m.hint}>
                <div className="text-xs text-muted-foreground">{m.label}</div>
                <div className="text-xl font-semibold tabular-nums">{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <PhoneIncoming className="h-3.5 w-3.5" /> Llamadas entrantes
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Recibidas", value: report.inbound.received, hint: "Llamadas que llegaron al número" },
              { label: "Atendidas", value: report.inbound.answered, hint: "Un asesor contestó" },
              { label: "No atendidas", value: report.inbound.missed, hint: "Nadie contestó: quedan en su pestaña" },
              { label: "Tasa de atención", value: `${report.inbound.attentionRate}%`, hint: "Atendidas sobre las recibidas" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-border bg-background/40 p-2.5" title={m.hint}>
                <div className="text-xs text-muted-foreground">{m.label}</div>
                <div className="text-xl font-semibold tabular-nums">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Tabs value={view} onValueChange={setView}>
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="historial">Historial</TabsTrigger>
          <TabsTrigger value="perdidas">Entrantes no atendidas ({missed.length})</TabsTrigger>
          <TabsTrigger value="responsables">Por responsable</TabsTrigger>
          <TabsTrigger value="estados">Estados del equipo</TabsTrigger>
          <TabsTrigger value="campanas">Campañas</TabsTrigger>
        </TabsList>

        <TabsContent value="historial" className="mt-4">
          <CallHistoryList rows={filtered} isLoading={isLoading} onAnalyze={setAnalysisCall} />
        </TabsContent>

        <TabsContent value="perdidas" className="mt-4">
          <CallHistoryList rows={filtered} isLoading={isLoading} onAnalyze={setAnalysisCall} missedOnly />
        </TabsContent>

        <TabsContent value="responsables" className="mt-4">
          <CallsByAdvisorTable
            rows={report.byAdvisor}
            isLoading={isLoading}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={(k) => {
              if (k === sortKey) setSortDir((d) => (d === "desc" ? "asc" : "desc"));
              else { setSortKey(k); setSortDir("desc"); }
            }}
          />
        </TabsContent>

        <TabsContent value="estados" className="mt-4">
          <AgentStatusTab period={period} onPeriodChange={setPeriod} />
        </TabsContent>

        <TabsContent value="campanas" className="mt-4">
          <CallCampaignsTab />
        </TabsContent>
      </Tabs>

      <CallAnalysisDialog call={calls?.find((c) => c.id === analysisCall?.id) ?? analysisCall} onClose={() => setAnalysisCall(null)} />
    </div>
  );
}

const PAGE_SIZE = 25;
const fmtDur = (s?: number | null) => s == null ? "—" : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function CallHistoryList({ rows, isLoading, onAnalyze, missedOnly = false }: {
  rows: CallsReportRow[];
  isLoading: boolean;
  onAnalyze: (call: any) => void;
  missedOnly?: boolean;
}) {
  const [direction, setDirection] = useState("all");
  const [status, setStatus] = useState("all");
  const [kind, setKind] = useState("all");
  const [extra, setExtra] = useState("all");
  const [owner, setOwner] = useState("all");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { setPage(0); }, [direction, status, kind, extra, owner]);

  const owners = useMemo(() => [...new Set(rows.map((c) => c.advisorName ?? "Sin asignar"))].sort(), [rows]);
  const list = useMemo(() => rows.filter((c) => {
    if (direction !== "all" && (c.direction === "inbound" ? "inbound" : "outbound") !== direction) return false;
    if (status !== "all" && c.status !== status) return false;
    const eff = isEffectiveCall({ status: c.status, duration: c.duration_seconds }, c.ai_summary ?? "");
    if (kind === "effective" && !eff) return false;
    if (kind === "attempt" && eff) return false;
    if (extra === "recording" && !isRecordingDownloadable(c as any)) return false;
    if (extra === "analysis" && !c.ai_summary) return false;
    if (extra === "no_analysis" && c.ai_summary) return false;
    if (owner !== "all" && (c.advisorName ?? "Sin asignar") !== owner) return false;
    return true;
  }), [rows, direction, status, kind, extra, owner]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const visible = list.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const active = [direction, status, kind, extra, owner].some((v) => v !== "all");
  const sel = (label: string, value: string, set: (v: string) => void, opts: [string, string][]) => (
    <Select value={value} onValueChange={set}>
      <SelectTrigger aria-label={label} className="h-9 w-full sm:w-44"><SelectValue /></SelectTrigger>
      <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
    </Select>
  );

  if (isLoading) {
    return <div className="space-y-2">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>;
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {!missedOnly && sel("Dirección", direction, setDirection, [["all", "Todas las direcciones"], ["outbound", "Salientes"], ["inbound", "Entrantes"]])}
        {!missedOnly && sel("Estado", status, setStatus, [["all", "Todos los estados"], ...Object.entries(STATUS_LABEL).map(([k, v]) => [k, v.label] as [string, string])])}
        {!missedOnly && sel("Tipo", kind, setKind, [["all", "Efectivas e intentos"], ["effective", "Solo efectivas"], ["attempt", "Solo intentos"]])}
        {sel("Contenido", extra, setExtra, [["all", "Con o sin grabación"], ["recording", "Con grabación"], ["analysis", "Con análisis IA"], ["no_analysis", "Sin análisis IA"]])}
        {sel("Responsable", owner, setOwner, [["all", "Todos los responsables"], ...owners.map((o) => [o, o] as [string, string])])}
        {active && <Button size="sm" variant="ghost" onClick={() => { setDirection("all"); setStatus("all"); setKind("all"); setExtra("all"); setOwner("all"); }}>Limpiar filtros</Button>}
        <span className="ml-auto text-xs text-muted-foreground">{list.length} llamada(s)</span>
      </div>

      {list.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Phone className="mx-auto mb-3 h-10 w-10 opacity-40" />
          <p>{missedOnly && !active ? "No hay llamadas entrantes sin atender en este periodo." : "No hay llamadas que coincidan."}</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8" />
                <TableHead>Contacto</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead className="text-right">Duración</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((c) => {
                const st = STATUS_LABEL[c.status] ?? { label: c.status, variant: "outline" as const };
                const eff = isEffectiveCall({ status: c.status, duration: c.duration_seconds }, c.ai_summary ?? "");
                const contact = (c as any).contacts as { name?: string } | undefined;
                const number = c.direction === "inbound" ? c.from_number : c.to_number;
                const hasDetail = !!(c.ai_summary || (c as any).notes || c.ended_at);
                const isOpen = open === c.id;
                return (
                  <Fragment key={c.id}>
                    <TableRow className={hasDetail ? "cursor-pointer" : ""} onClick={() => hasDetail && setOpen(isOpen ? null : c.id)}>
                      <TableCell>{c.direction === "inbound" ? <PhoneIncoming className="h-4 w-4 text-accent" aria-label="Entrante" /> : <PhoneOutgoing className="h-4 w-4 text-primary" aria-label="Saliente" />}</TableCell>
                      <TableCell className="max-w-[220px]">
                        {c.contact_id ? <Link to={`/contacts/${c.contact_id}`} onClick={(e) => e.stopPropagation()} className="block truncate font-medium hover:underline">{contact?.name ?? "Contacto"}</Link> : <span className="block truncate font-medium">{number}</span>}
                        <span className="block truncate text-xs text-muted-foreground">{number}</span>
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs" title={new Date(c.created_at).toLocaleString("es-MX")}>
                        <div>{new Date(c.created_at).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" })}</div>
                        <div className="text-muted-foreground">{formatDistanceToNow(new Date(c.created_at), { addSuffix: true, locale: es })}</div>
                      </TableCell>
                      <TableCell><div className="flex flex-wrap gap-1"><Badge variant={st.variant}>{st.label}</Badge>{isMissedInbound(c) && <Badge variant="destructive">No atendida</Badge>}</div></TableCell>
                      <TableCell className="max-w-[200px]">
                        <Badge variant={eff ? "default" : "secondary"}>{eff ? "Efectiva" : "Intento"}</Badge>
                        {c.outcome && <span className="mt-0.5 block truncate text-xs text-muted-foreground">{c.outcome}</span>}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{fmtDur(c.duration_seconds)}</TableCell>
                      <TableCell className="max-w-[160px] truncate text-xs">{c.advisorName ?? "Sin asignar"}</TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          {isRecordingDownloadable(c as any) && <CallRecordingButton callId={c.id} size="icon" />}
                          <Button size="sm" variant={c.ai_summary ? "secondary" : "outline"} onClick={() => onAnalyze(c)}>
                            <Sparkles className="mr-1 h-4 w-4" />{c.ai_summary ? "Ver" : "Analizar"}
                          </Button>
                          {hasDetail && <Button size="icon" variant="ghost" className="h-8 w-8" aria-label={isOpen ? "Ocultar detalle" : "Ver detalle"} onClick={() => setOpen(isOpen ? null : c.id)}>
                            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                          </Button>}
                        </div>
                      </TableCell>
                    </TableRow>
                    {isOpen && (
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableCell />
                        <TableCell colSpan={7} className="space-y-1 text-sm text-muted-foreground">
                          {(c.ended_at || ["completed", "failed", "no_answer", "busy", "voicemail"].includes(c.status)) && <CallHangupDetails hangup_by={c.hangup_by} hangup_at={c.hangup_at} userId={c.user_id} />}
                          {(c as any).notes && <p><span className="font-medium text-foreground">Nota:</span> {(c as any).notes}</p>}
                          {c.ai_summary && <p><span className="font-medium text-foreground">Resumen IA:</span> {c.ai_summary}</p>}
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 text-sm">
          <span className="text-muted-foreground">Página {safePage + 1} de {pages}</span>
          <Button size="sm" variant="outline" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>Anterior</Button>
          <Button size="sm" variant="outline" disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)}>Siguiente</Button>
        </div>
      )}
    </div>
  );
}
