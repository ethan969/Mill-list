import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getRoomAvailability, firstAvailableSection } from "@/lib/room-availability";
import { requireRoomAccess } from "@/lib/require-room-access";
import EmptyState from "@/components/EmptyState";
import CapitalStackChart from "@/components/slate/CapitalStackChart";
import FinanceStat from "@/components/FinanceStat";
import { calculateFilmFinance } from "@/lib/finance";
import { CURRENCY_SYMBOLS, type CurrencyOption } from "@/lib/finance-options";

export default async function FinancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireRoomAccess(slug);

  const project = await prisma.project.findUnique({
    where: { slug },
    select: {
      id: true,
      currency: true,
      grossBudget: true,
      equitySought: true,
      minimumTicket: true,
      financeUpdatedAt: true,
      financeSources: { select: { amount: true, status: true } },
    },
  });
  if (!project) notFound();

  // Same calculation the slate film page uses for one film — no FX
  // conversion and no cross-film aggregation here, since this is always
  // exactly one project in its own currency.
  const finance = calculateFilmFinance(
    project.currency,
    project.grossBudget !== null ? Number(project.grossBudget) : null,
    project.financeSources.map((s) => ({ amount: Number(s.amount), status: s.status }))
  );

  if (!finance) {
    const fallback = firstAvailableSection(await getRoomAvailability(project.id));
    if (fallback) redirect(`/${slug}/room/${fallback}`);
    return <EmptyState label="Finance" />;
  }

  const currencySymbol = project.currency
    ? CURRENCY_SYMBOLS[project.currency as CurrencyOption]
    : "";

  return (
    <div className="rounded-lg border border-border bg-surface p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {finance.budget !== null && (
          <FinanceStat
            label="Budget"
            numericValue={finance.budget}
            kind="money"
            currencySymbol={currencySymbol}
          />
        )}
        {finance.percentFinanced !== null ? (
          <FinanceStat label="% financed" numericValue={finance.percentFinanced} kind="percent" />
        ) : (
          <FinanceStat label="% financed" value="—" />
        )}
        {project.equitySought !== null && (
          <FinanceStat
            label="Equity sought"
            numericValue={Number(project.equitySought)}
            kind="money"
            currencySymbol={currencySymbol}
          />
        )}
        {project.minimumTicket !== null ? (
          <FinanceStat
            label="Minimum ticket"
            numericValue={Number(project.minimumTicket)}
            kind="money"
            currencySymbol={currencySymbol}
          />
        ) : (
          <FinanceStat label="Minimum ticket" value="Contact us" />
        )}
      </div>
      <div className="mt-5">
        <CapitalStackChart
          currencySymbol={currencySymbol}
          committed={finance.committedTotal}
          inNegotiation={finance.inNegotiationTotal}
          sought={finance.soughtTotal}
          budget={finance.budget}
        />
      </div>
      {project.financeUpdatedAt && (
        <p className="mt-4 text-[11px] text-muted">
          Last updated{" "}
          {project.financeUpdatedAt.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}
    </div>
  );
}
