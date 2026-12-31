import {
  Boxes,
  CalendarCheck,
  Handshake,
  Kanban,
  LayoutDashboard,
  MessageCircle,
  ReceiptIndianRupee,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/showcase/kit";
import {
  body,
  box,
  BuildStack,
  Frame,
  Legend,
  muted,
  Pill,
  Ring,
  rule,
  shades,
  Stat,
  strong,
  type Step,
  type Tone,
} from "./BuildStack";

/*
 * RaaS (Result as a Service) page: our own business operating system, module by module.
 * Content follows the RaaS product (Raas Development repo: docs/SPEC.md, docs/ROADMAP.md).
 * India first, so rupees and GST. Sample business: Shree Interiors, Ahmedabad.
 */

const bg = "h-full bg-neutral-50 p-3 md:p-4 dark:bg-neutral-950/60";

/* ---------- 1. Marketing: WhatsApp inbox with AI replies ---------- */

const chats: [name: string, msg: string, who: string, tone: Tone][] = [
  ["Riya Desai", "Kitchen redo for a 2BHK, budget?", "AI replied", "green"],
  ["Amit Patel", "Can someone call me at 6?", "Needs you", "orange"],
  ["Neha Joshi", "Sent photos of the living room", "AI replied", "green"],
  ["Karan Mehta", "STOP", "Opted out", "grey"],
];

function MarketingView() {
  return (
    <Frame label="RaaS · Marketing › Inbox">
      <div className={cn(bg, "grid gap-3 md:grid-cols-5")}>
        <div className={cn(box, "px-3 md:col-span-2")}>
          <ul className={rule}>
            {chats.map(([name, msg, who, tone]) => (
              <li key={name} className="flex items-center gap-2 py-2 text-[11px]">
                <Avatar name={name} size={22} />
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate", strong)}>{name}</span>
                  <span className={cn("block truncate", muted)}>{msg}</span>
                </span>
                <Pill tone={tone}>{who}</Pill>
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(box, "flex flex-col gap-2 p-3 text-[11px] md:col-span-3")}>
          <div className="flex items-center justify-between">
            <span className={strong}>Riya Desai · WhatsApp</span>
            <Pill tone="orange">Lead created in CRM</Pill>
          </div>
          <p
            className={cn("max-w-[80%] rounded-lg bg-black/5 px-2.5 py-1.5 dark:bg-white/10", body)}
          >
            Hi, I want to redo my kitchen. 2BHK in Satellite. What would it cost?
          </p>
          <p className="ml-auto max-w-[80%] rounded-lg bg-[#ff4d31] px-2.5 py-1.5 text-white">
            Hi Riya! Modular kitchens for a 2BHK usually start at ₹2.4L. Can our designer visit this
            Saturday at 11?
          </p>
          <p
            className={cn("max-w-[80%] rounded-lg bg-black/5 px-2.5 py-1.5 dark:bg-white/10", body)}
          >
            Saturday works 👍
          </p>
          <span className={cn("mt-auto text-[10px]", muted)}>
            Replied by AI in 40 sec · hands over to a person when asked
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 2. Sales: every lead in one pipeline ---------- */

const stages: [stage: string, deals: [string, string, string][]][] = [
  [
    "New",
    [
      ["Riya Desai", "₹2.4L", "WhatsApp"],
      ["Vikram Shah", "₹1.1L", "Google"],
    ],
  ],
  [
    "Qualified",
    [
      ["Neha Joshi", "₹3.8L", "Instagram"],
      ["Farhan Ali", "₹96k", "Event"],
    ],
  ],
  ["Quote sent", [["Pooja Rao", "₹5.2L", "Referral"]]],
  ["Won", [["Sanjay Iyer", "₹4.6L", "WhatsApp"]]],
];

function SalesView() {
  return (
    <Frame label="RaaS · Sales › Pipeline">
      <div className={cn(bg, "grid grid-cols-2 gap-2 md:grid-cols-4")}>
        {stages.map(([stage, deals]) => (
          <div key={stage} className="min-w-0 rounded-lg bg-black/[0.03] p-2 dark:bg-white/[0.04]">
            <div className={cn("mb-2 flex justify-between text-[10px] font-semibold", muted)}>
              {stage}
              <span>{deals.length}</span>
            </div>
            <div className="space-y-2">
              {deals.map(([name, value, src]) => (
                <div key={name} className={cn(box, "p-2 text-[11px]")}>
                  <div className="flex items-center gap-1.5">
                    <Avatar name={name} size={18} />
                    <span className={cn("truncate", strong)}>{name}</span>
                  </div>
                  <div className={cn("mt-1 flex justify-between", muted)}>
                    <span>{value}</span>
                    <span>{src}</span>
                  </div>
                  {stage === "Qualified" && (
                    <div className="mt-1.5">
                      <Pill tone="green">Result counted</Pill>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- 3. Accounts: GST invoices, CA review ---------- */

const invoices: [no: string, who: string, amt: string, tone: Tone, status: string][] = [
  ["INV-0142", "Sanjay Iyer", "₹5,42,800", "green", "Paid"],
  ["INV-0141", "Mehul Traders", "₹1,18,000", "amber", "Reminder sent"],
  ["INV-0140", "Kavya Nair", "₹64,900", "red", "12 days overdue"],
  ["BILL-0088", "Laminates India", "₹2,06,500", "grey", "Supplier bill"],
];

function AccountsView() {
  return (
    <Frame label="RaaS · Accounts › Invoices">
      <div className={bg}>
        <div className={cn(box, "grid grid-cols-3 gap-3 p-3")}>
          <Stat label="Sales this month" value="₹18.6L" note="+14% vs Nov" />
          <Stat label="Owed to you" value="₹3.2L" note="7 invoices" />
          <Stat label="GST payable" value="₹1.9L" note="GSTR-3B due 20 Jan" />
        </div>
        <div className={cn(box, "mt-3 px-3")}>
          <ul className={rule}>
            {invoices.map(([no, who, amt, tone, status]) => (
              <li key={no} className="flex items-center gap-3 py-2 text-[11px]">
                <span className={cn("w-16 font-mono", muted)}>{no}</span>
                <span className={cn("min-w-0 flex-1 truncate", body)}>{who}</span>
                <span className={cn("tabular-nums", strong)}>{amt}</span>
                <span className="w-24 text-right">
                  <Pill tone={tone}>{status}</Pill>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(box, "mt-3 flex items-center justify-between p-3 text-[11px]")}>
          <span className={body}>December books ready for your CA</span>
          <Pill tone="orange">Shared with CA Mehta</Pill>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 4. Inventory: stock, low-stock alerts, purchase orders ---------- */

const stock: [item: string, where: string, qty: number, reorder: number][] = [
  ["Plywood 18mm (sheet)", "Naroda godown", 42, 30],
  ["Laminate · Walnut", "Naroda godown", 9, 20],
  ["Soft-close hinges", "Showroom", 310, 100],
  ["Quartz top (slab)", "Naroda godown", 4, 6],
];

function InventoryView() {
  return (
    <Frame label="RaaS · Inventory › Stock">
      <div className={bg}>
        <div className={cn(box, "px-3")}>
          <ul className={rule}>
            {stock.map(([item, where, qty, reorder]) => {
              const low = qty < reorder;
              return (
                <li key={item} className="flex items-center gap-3 py-2 text-[11px]">
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate", body)}>{item}</span>
                    <span className={cn("block", muted)}>{where}</span>
                  </span>
                  <span className="w-24">
                    <span className="block h-1.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                      <span
                        className={cn("block h-full", low ? "bg-[#ff4d31]" : "bg-emerald-500")}
                        style={{ width: `${Math.min(100, (qty / (reorder * 2)) * 100)}%` }}
                      />
                    </span>
                  </span>
                  <span className={cn("w-10 text-right tabular-nums", strong)}>{qty}</span>
                  <span className="w-20 text-right">
                    {low ? <Pill tone="red">Low stock</Pill> : <Pill tone="grey">OK</Pill>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={cn(box, "mt-3 p-3 text-[11px]")}>
          <div className="flex items-center justify-between">
            <span className={strong}>PO-0057 · Laminates India</span>
            <Pill tone="amber">Waiting for your approval</Pill>
          </div>
          <p className={cn("mt-1", muted)}>
            Raised from the low-stock alert: 40 × Laminate Walnut, ₹86,400 + GST. Received goods
            update stock and accounts.
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 5. HR: attendance, leave, payroll ---------- */

const team: [name: string, role: string, tone: Tone, status: string][] = [
  ["Hetal Shah", "Designer", "green", "In · 9:42"],
  ["Rahul Verma", "Site supervisor", "green", "In · 9:15"],
  ["Meera Pillai", "Accounts", "amber", "Leave request"],
  ["Imran Khan", "Carpenter", "grey", "Not in yet"],
];

function HrView() {
  return (
    <Frame label="RaaS · HR › Today">
      <div className={cn(bg, "grid gap-3 md:grid-cols-5")}>
        <div className={cn(box, "px-3 md:col-span-3")}>
          <ul className={rule}>
            {team.map(([name, role, tone, status]) => (
              <li key={name} className="flex items-center gap-2 py-2 text-[11px]">
                <Avatar name={name} size={22} />
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate", strong)}>{name}</span>
                  <span className={cn("block truncate", muted)}>{role}</span>
                </span>
                <Pill tone={tone}>{status}</Pill>
              </li>
            ))}
          </ul>
        </div>
        <div
          className={cn(box, "flex flex-col items-center justify-center gap-3 p-3 md:col-span-2")}
        >
          <Ring
            parts={[
              [11, shades[0]],
              [2, shades[2]],
              [1, shades[3]],
            ]}
          >
            <span className={cn("text-[15px]", strong)}>11/14</span>
            <span className={cn("text-[9px]", muted)}>present</span>
          </Ring>
          <Legend
            items={[
              ["Present", shades[0]],
              ["On leave", shades[2]],
              ["Absent", shades[3]],
            ]}
          />
          <div className="w-full border-t border-black/5 pt-2 text-center text-[11px] dark:border-white/5">
            <span className={body}>December payroll · ₹4.8L</span>
            <div className="mt-1">
              <Pill tone="green">Posted to accounts</Pill>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 6. Requirements marketplace and business events ---------- */

const posts: [who: string, need: string, city: string, quotes: number][] = [
  ["Patel Builders", "Modular kitchens for 24 flats", "Ahmedabad", 5],
  ["Hotel Sangam", "Lobby furniture, 40 pieces", "Vadodara", 3],
  ["Nexa Offices", "Workstations for 60 seats", "Surat", 7],
];

function MarketView() {
  return (
    <Frame label="RaaS · Requirements › For you">
      <div className={bg}>
        <div className="space-y-2">
          {posts.map(([who, need, city, quotes], i) => (
            <div key={who} className={cn(box, "flex items-center gap-3 p-3 text-[11px]")}>
              <Avatar name={who} size={26} />
              <span className="min-w-0 flex-1">
                <span className={cn("block truncate", strong)}>{need}</span>
                <span className={cn("block truncate", muted)}>
                  {who} · {city} · {quotes} quotes
                </span>
              </span>
              {i === 0 ? (
                <Pill tone="green">Your quote shortlisted</Pill>
              ) : (
                <Pill tone="orange">Send quote</Pill>
              )}
            </div>
          ))}
        </div>
        <div className={cn(box, "mt-3 flex items-center gap-3 p-3 text-[11px]")}>
          <CalendarCheck className="h-5 w-5 shrink-0 text-[#ff4d31]" />
          <span className="min-w-0 flex-1">
            <span className={cn("block truncate", strong)}>Interior & Design Expo · 18 Jan</span>
            <span className={cn("block truncate", muted)}>
              Registered · people you meet there go straight into your CRM
            </span>
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- 7. One dashboard, and Ask RaaS ---------- */

const attention: [text: string, tone: Tone, tag: string][] = [
  ["Payment from Kavya Nair still pending", "red", "Accounts"],
  ["New lead from WhatsApp: Riya Desai", "orange", "Sales"],
  ["Stock low on Laminate Walnut", "amber", "Inventory"],
  ["December books ready for CA review", "green", "Accounts"],
];

export function DashboardView() {
  return (
    <Frame label="RaaS · Dashboard › This month">
      <div className={bg}>
        <div className={cn(box, "grid grid-cols-2 gap-3 p-3 md:grid-cols-4")}>
          <Stat label="Qualified leads" value="38" note="+9 vs Nov" />
          <Stat label="Sales" value="₹18.6L" note="+14%" />
          <Stat label="Owed to you" value="₹3.2L" note="7 invoices" />
          <Stat label="Tasks due today" value="6" note="2 overdue" />
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-5">
          <div className={cn(box, "px-3 md:col-span-3")}>
            <div className={cn("pt-2.5 text-[10px] font-semibold", muted)}>Needs you</div>
            <ul className={rule}>
              {attention.map(([text, tone, tag]) => (
                <li key={text} className="flex items-center gap-2 py-2 text-[11px]">
                  <span className={cn("min-w-0 flex-1 truncate", body)}>{text}</span>
                  <Pill tone={tone}>{tag}</Pill>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(box, "flex flex-col gap-2 p-3 text-[11px] md:col-span-2")}>
            <span className={cn("text-[10px] font-semibold", muted)}>Ask RaaS</span>
            <p className="ml-auto rounded-lg bg-[#ff4d31] px-2.5 py-1.5 text-white">
              Who hasn't paid this month?
            </p>
            <p className={cn("rounded-lg bg-black/5 px-2.5 py-1.5 dark:bg-white/10", body)}>
              3 customers owe ₹3.2L. Kavya Nair is the oldest: ₹64,900, 12 days overdue. Send a
              reminder on WhatsApp?
            </p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

const steps: Step[] = [
  {
    name: "Marketing",
    icon: MessageCircle,
    text: "WhatsApp, Instagram, Facebook, Google and email in one inbox, with AI that replies around the clock.",
    features: [
      "AI replies on WhatsApp 24/7, hands over to a person when needed",
      "Broadcasts only to customers who opted in",
      "Google Business Profile, reviews and Ads run from RaaS",
      "Every chat becomes a lead in the CRM",
    ],
    outcome: "No enquiry waits until morning.",
    View: MarketingView,
  },
  {
    name: "Sales CRM",
    icon: Kanban,
    text: "Every lead from every source lands in one pipeline, assigned and followed up.",
    features: [
      "Pipelines and stages shaped to how you sell",
      "Lead assignment and follow-up reminders",
      "GST quotes with discount approval",
      "The full customer history in one timeline",
    ],
    outcome: "You see what each channel actually brings in.",
    View: SalesView,
  },
  {
    name: "Accounts",
    icon: ReceiptIndianRupee,
    text: "Indian accounting on autopilot. Day-to-day entries post themselves; you only review.",
    features: [
      "GST invoices, bills, credit and debit notes",
      "Payment reminders to customers",
      "Bank import and reconciliation",
      "P&L, outstanding and GST summary, shared with your CA",
    ],
    outcome: "Month-end books without the month-end scramble.",
    View: AccountsView,
  },
  {
    name: "Inventory",
    icon: Boxes,
    text: "All stock across godowns and shops in one place, linked to sales and accounts.",
    features: [
      "Multiple warehouses, batches and expiry",
      "Low-stock alerts that raise purchase orders",
      "Deliveries from packing to delivered",
      "Stock in and out posts to accounts",
    ],
    outcome: "No stock-outs, no counting by hand.",
    View: InventoryView,
  },
  {
    name: "HR & payroll",
    icon: Handshake,
    text: "Your team, attendance, leave and salaries, run from the same system.",
    features: [
      "Employee records and documents",
      "Attendance and leave with approvals",
      "Payroll posted to accounts, CSV for your CA",
      "Time tracking and KPIs",
    ],
    outcome: "Payday is a click, not a weekend.",
    View: HrView,
  },
  {
    name: "Marketplace & events",
    icon: CalendarCheck,
    text: "Post what you need, quote on what others need, and meet buyers at business events.",
    features: [
      "Requirements from other businesses on RaaS",
      "Quote, chat and get shortlisted in the app",
      "Business events by city, industry and date",
      "Responses and people you meet become leads",
    ],
    outcome: "New business finds you, not just the other way round.",
    View: MarketView,
  },
  {
    name: "One dashboard",
    icon: LayoutDashboard,
    text: "The whole business on one screen, and an AI assistant you can ask anything.",
    features: [
      "What needs you today, from every module",
      'Ask RaaS: "how many leads this week?", "who hasn\'t paid?"',
      "Team roles and permissions",
      "Live alerts and one-tap approvals",
    ],
    outcome: "Run the business, not ten apps.",
    View: DashboardView,
  },
];

export function RaasModules() {
  return (
    <BuildStack
      title={
        <>
          One system. <span className="text-[#ff4d31]">The whole business.</span>
        </>
      }
      subtitle="Scroll through RaaS, module by module: from the first WhatsApp message to the books your CA signs off."
      steps={steps}
    />
  );
}
