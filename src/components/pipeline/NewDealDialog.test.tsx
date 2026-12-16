import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

const { createDeal, toastError, toastSuccess } = vi.hoisted(() => ({
  createDeal: vi.fn().mockResolvedValue({ id: "d1" }),
  toastError: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/lib/queries/pipeline", () => ({
  useContactsLite: () => ({ data: [] }),
  useCreateDeal: () => ({ mutateAsync: createDeal, isPending: false }),
  usePipelines: () => ({ data: [{ id: "p1", name: "Ventas", isDefault: true }] }),
  useStages: () => ({ data: [{ id: "s1", name: "Nuevo", position: 1, isWon: false, isLost: false }] }),
}));
vi.mock("@/lib/queries/monthlyGoals", () => ({
  useProductCategories: () => ({ data: [{ id: "cat1", name: "Diseño web" }] }),
}));
vi.mock("@/lib/queries/tenant", () => ({ useTenantId: () => ({ data: "tenant-1" }) }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: { id: "u1" } }) }));
vi.mock("@tanstack/react-query", () => ({ useQueryClient: () => ({ invalidateQueries: vi.fn() }) }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: vi.fn() } }));
vi.mock("sonner", () => ({ toast: { error: toastError, success: toastSuccess } }));

import { NewDealDialog } from "./NewDealDialog";

beforeAll(() => {
  window.HTMLElement.prototype.hasPointerCapture = vi.fn();
  window.HTMLElement.prototype.setPointerCapture = vi.fn();
  window.HTMLElement.prototype.releasePointerCapture = vi.fn();
  window.HTMLElement.prototype.scrollIntoView = vi.fn();
});

function openDialog() {
  const onOpenChange = vi.fn();
  render(<NewDealDialog open onOpenChange={onOpenChange} stages={[]} />);
  return onOpenChange;
}

function fillAmount() {
  fireEvent.change(screen.getByLabelText("Monto MXN*"), { target: { value: "15000" } });
}

async function chooseProduct() {
  const trigger = screen.getByLabelText("Categoría / producto");
  fireEvent.keyDown(trigger, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("option", { name: "Diseño web" }));
}

afterEach(() => {
  cleanup();
  createDeal.mockClear();
  toastError.mockClear();
  toastSuccess.mockClear();
});

describe("nombre de una nueva oportunidad", () => {
  it("permite crear con un nombre escrito y sin configurar un producto", async () => {
    const onOpenChange = openDialog();
    fireEvent.change(screen.getByLabelText("Nombre de la oportunidad*"), { target: { value: "Sitio web Dental Clinic" } });
    fillAmount();
    fireEvent.click(screen.getByRole("button", { name: "Crear Oportunidad" }));

    await waitFor(() => expect(createDeal).toHaveBeenCalledWith(expect.objectContaining({
      name: "Sitio web Dental Clinic",
      productCategoryId: null,
      amount: 15000,
    })));
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });

  it("sugiere el nombre del producto elegido", async () => {
    openDialog();
    await chooseProduct();
    expect(screen.getByLabelText("Nombre de la oportunidad*")).toHaveValue("Diseño web");

    fillAmount();
    fireEvent.click(screen.getByRole("button", { name: "Crear Oportunidad" }));
    await waitFor(() => expect(createDeal).toHaveBeenCalledWith(expect.objectContaining({
      name: "Diseño web",
      productCategoryId: "cat1",
    })));
  });

  it("conserva el nombre cambiado después de elegir un producto", async () => {
    openDialog();
    await chooseProduct();
    fireEvent.change(screen.getByLabelText("Nombre de la oportunidad*"), { target: { value: "Rediseño de tienda en línea" } });
    fillAmount();
    fireEvent.click(screen.getByRole("button", { name: "Crear Oportunidad" }));

    await waitFor(() => expect(createDeal).toHaveBeenCalledWith(expect.objectContaining({
      name: "Rediseño de tienda en línea",
      productCategoryId: "cat1",
    })));
  });

  it("no permite guardar sin nombre ni producto", () => {
    openDialog();
    fillAmount();
    fireEvent.click(screen.getByRole("button", { name: "Crear Oportunidad" }));

    expect(toastError).toHaveBeenCalledWith("Escribe el nombre o selecciona la categoría / producto");
    expect(createDeal).not.toHaveBeenCalled();
  });
});
