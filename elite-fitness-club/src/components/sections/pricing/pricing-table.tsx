import { Check, Minus } from "lucide-react";
import { pricingPlans } from "@/data/pricing";

const rows = [
  { label: "Gym floor & cardio access", values: [true, true, true] },
  { label: "Group classes", values: ["2/week", "Unlimited", "Unlimited"] },
  { label: "Personal training sessions", values: ["-", "1/month", "4/month"] },
  { label: "Nutrition consultation", values: [false, true, true] },
  { label: "Guest passes", values: ["-", "2/month", "Unlimited"] },
  { label: "Recovery zone access", values: [false, false, true] },
  { label: "Dedicated success coach", values: [false, false, true] },
  { label: "Priority class booking", values: [false, true, true] },
];

export default function PricingTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-white/10 bg-surface/60">
            <th className="p-6 font-display text-sm font-semibold uppercase tracking-wider text-muted">
              Feature
            </th>
            {pricingPlans.map((plan) => (
              <th key={plan.id} className="p-6 text-center">
                <p className="font-display text-lg font-bold">{plan.name}</p>
                <p className="mt-1 font-display text-2xl font-bold text-primary">
                  ₹{plan.monthlyPrice.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-muted">/mo</span>
                </p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.label}
              className={i % 2 === 0 ? "bg-surface/20" : "bg-transparent"}
            >
              <td className="p-6 text-sm text-foreground/85">{row.label}</td>
              {row.values.map((val, idx) => (
                <td key={idx} className="p-6 text-center text-sm">
                  {typeof val === "boolean" ? (
                    val ? (
                      <Check className="mx-auto h-5 w-5 text-primary" />
                    ) : (
                      <Minus className="mx-auto h-5 w-5 text-white/20" />
                    )
                  ) : (
                    <span className="text-foreground/80">{val}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
