import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CallHistoryList } from "./Calls";
import type { CallsReportRow } from "@/lib/reports/callsReport";

afterEach(() => { cleanup(); });

const row = (n: number): CallsReportRow => ({
  id: `c${n}`,
  direction: "outbound",
  status: "completed",
  duration_seconds: 60,
  answered_at: "2026-12-01T10:00:00Z",
  created_at: "2026-12-01T10:00:00Z",
  user_id: "u1",
  contact_id: null,
  from_number: "+525500000000",
  to_number: `+5255111${String(n).padStart(4, "0")}`,
  advisorName: "Ana",
});

const rows = (count: number) => Array.from({ length: count }, (_, i) => row(i + 1));

const renderList = (list: CallsReportRow[]) =>
  render(<MemoryRouter><CallHistoryList rows={list} isLoading={false} onAnalyze={() => {}} /></MemoryRouter>);

it("keeps the current page when a new call arrives", () => {
  const { rerender } = renderList(rows(30));
  expect(screen.getByText("Página 1 de 2")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(screen.getByText("Página 2 de 2")).toBeTruthy();
  expect(screen.getAllByText("+52551110026").length).toBeGreaterThan(0);

  // The list auto-refreshes and a call made after this one lands at the top.
  rerender(<MemoryRouter><CallHistoryList rows={[row(31), ...rows(30)]} isLoading={false} onAnalyze={() => {}} /></MemoryRouter>);

  expect(screen.getByText("Página 2 de 2")).toBeTruthy();
  expect(screen.getAllByText("+52551110026").length).toBeGreaterThan(0);
  expect(screen.queryByText("+52551110001")).toBeNull();
});

it("shows the first page when the list shrinks below the current page", () => {
  const { rerender } = renderList(rows(30));
  fireEvent.click(screen.getByRole("button", { name: "Siguiente" }));
  expect(screen.getByText("Página 2 de 2")).toBeTruthy();

  rerender(<MemoryRouter><CallHistoryList rows={rows(5)} isLoading={false} onAnalyze={() => {}} /></MemoryRouter>);

  expect(screen.queryByText(/Página \d+ de \d+/)).toBeNull();
  expect(screen.getAllByText("+52551110001").length).toBeGreaterThan(0);
});
