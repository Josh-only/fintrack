import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import {
  TrendingUp, TrendingDown, DollarSign, CreditCard,
  Plus, Trash2, ArrowUpRight, ArrowDownRight, Target,
  ShoppingCart, Home, Car, Coffee, Zap, MoreHorizontal
} from "lucide-react";

const COLORS = ["#00C9FF", "#FF6B6B", "#FFD93D", "#6BCB77", "#845EC2"];

const categoryIcons = {
  Housing: Home,
  Transport: Car,
  Food: Coffee,
  Shopping: ShoppingCart,
  Utilities: Zap,
  Other: MoreHorizontal,
};

const initialTransactions = [
  { id: 1, name: "Monthly Salary", amount: 5500, type: "income", category: "Other", date: "2024-02-01" },
  { id: 2, name: "Rent Payment", amount: 1200, type: "expense", category: "Housing", date: "2024-02-02" },
  { id: 3, name: "Grocery Store", amount: 180, type: "expense", category: "Food", date: "2024-02-04" },
  { id: 4, name: "Freelance Project", amount: 800, type: "income", category: "Other", date: "2024-02-06" },
  { id: 5, name: "Electric Bill", amount: 95, type: "expense", category: "Utilities", date: "2024-02-08" },
  { id: 6, name: "Amazon Order", amount: 230, type: "expense", category: "Shopping", date: "2024-02-10" },
  { id: 7, name: "Car Insurance", amount: 140, type: "expense", category: "Transport", date: "2024-02-12" },
  { id: 8, name: "Coffee Shops", amount: 65, type: "expense", category: "Food", date: "2024-02-14" },
  { id: 9, name: "Side Hustle", amount: 400, type: "income", category: "Other", date: "2024-02-16" },
  { id: 10, name: "Phone Bill", amount: 55, type: "expense", category: "Utilities", date: "2024-02-18" },
];

const monthlyData = [
  { month: "Sep", income: 5800, expenses: 3200 },
  { month: "Oct", income: 6100, expenses: 3800 },
  { month: "Nov", income: 5500, expenses: 2900 },
  { month: "Dec", income: 7200, expenses: 4100 },
  { month: "Jan", income: 6000, expenses: 3500 },
  { month: "Feb", income: 6700, expenses: 1965 },
];

const budgets = [
  { category: "Housing", limit: 1500, spent: 1200 },
  { category: "Food", limit: 400, spent: 245 },
  { category: "Transport", limit: 300, spent: 140 },
  { category: "Shopping", limit: 400, spent: 230 },
  { category: "Utilities", limit: 200, spent: 150 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "rgba(10,10,20,0.95)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 12,
        padding: "12px 16px",
        fontSize: 13,
        color: "#fff"
      }}>
        <p style={{ marginBottom: 6, opacity: 0.6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: "2px 0" }}>
            {p.name}: ${p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTx, setNewTx] = useState({ name: "", amount: "", type: "expense", category: "Food", date: "" });
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => { setTimeout(() => setAnimIn(true), 100); }, []);

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = Math.round((balance / totalIncome) * 100);

  const expensesByCategory = Object.entries(
    transactions.filter(t => t.type === "expense").reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const addTransaction = () => {
    if (!newTx.name || !newTx.amount || !newTx.date) return;
    setTransactions(prev => [
      { ...newTx, id: Date.now(), amount: parseFloat(newTx.amount) },
      ...prev
    ]);
    setNewTx({ name: "", amount: "", type: "expense", category: "Food", date: "" });
    setShowAddModal(false);
  };

  const deleteTransaction = (id) => setTransactions(prev => prev.filter(t => t.id !== id));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#06060f",
      fontFamily: "'DM Sans', sans-serif",
      color: "#fff",
      overflowX: "hidden",
    }}>
      {/* Google Font */}
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      {/* Background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(ellipse 80% 60% at 10% 0%, rgba(0,201,255,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(255,107,107,0.05) 0%, transparent 60%)"
      }} />

      {/* Header */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(6,6,15,0.85)", backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #00C9FF, #0077FF)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <DollarSign size={18} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>
            FinTrack
          </span>
        </div>

        <nav style={{ display: "flex", gap: 4 }}>
          {["overview", "transactions", "budgets"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "8px 18px", borderRadius: 8, border: "none",
              background: activeTab === tab ? "rgba(0,201,255,0.12)" : "transparent",
              color: activeTab === tab ? "#00C9FF" : "rgba(255,255,255,0.5)",
              fontSize: 14, fontWeight: 500, cursor: "pointer",
              textTransform: "capitalize", transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif"
            }}>
              {tab}
            </button>
          ))}
        </nav>

        <button onClick={() => setShowAddModal(true)} style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 20px", borderRadius: 10, border: "none",
          background: "linear-gradient(135deg, #00C9FF, #0077FF)",
          color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif"
        }}>
          <Plus size={16} /> Add Transaction
        </button>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 32px", position: "relative", zIndex: 1 }}>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div style={{ opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s" }}>

            {/* Stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 32 }}>
              {[
                { label: "Total Balance", value: `$${balance.toLocaleString()}`, sub: "Available funds", icon: DollarSign, gradient: "linear-gradient(135deg, #00C9FF, #0077FF)", up: true },
                { label: "Total Income", value: `$${totalIncome.toLocaleString()}`, sub: "This month", icon: TrendingUp, gradient: "linear-gradient(135deg, #6BCB77, #2ECC71)", up: true },
                { label: "Total Expenses", value: `$${totalExpenses.toLocaleString()}`, sub: "This month", icon: TrendingDown, gradient: "linear-gradient(135deg, #FF6B6B, #FF3A3A)", up: false },
                { label: "Savings Rate", value: `${savingsRate}%`, sub: "Of income saved", icon: Target, gradient: "linear-gradient(135deg, #FFD93D, #FF9F43)", up: true },
              ].map((card, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 20, padding: 24,
                  transition: "transform 0.2s, border-color 0.2s",
                  cursor: "default"
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: card.gradient,
                      display: "flex", alignItems: "center", justifyContent: "center"
                    }}>
                      <card.icon size={20} color="#fff" />
                    </div>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 4,
                      color: card.up ? "#6BCB77" : "#FF6B6B",
                      fontSize: 12, fontWeight: 600
                    }}>
                      {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {card.up ? "+8.2%" : "+3.1%"}
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 4, margin: "0 0 4px" }}>{card.label}</p>
                  <p style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Syne', sans-serif", margin: "4px 0" }}>{card.value}</p>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", margin: 0 }}>{card.sub}</p>
                </div>
              ))}
            </div>

            {/* Charts row */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 32 }}>
              {/* Area chart */}
              <div style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, padding: 28
              }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 24 }}>
                  Income vs Expenses
                </h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00C9FF" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#00C9FF" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="income" stroke="#00C9FF" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
                    <Area type="monotone" dataKey="expenses" stroke="#FF6B6B" strokeWidth={2} fill="url(#expGrad)" name="Expenses" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Pie chart */}
              <div style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, padding: 28
              }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
                  Spending by Category
                </h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={expensesByCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                      {expensesByCategory.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 12 }}>
                  {expensesByCategory.slice(0, 4).map((e, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{e.name}</span>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>${e.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent transactions */}
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: 28
            }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>
                Recent Transactions
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {transactions.slice(0, 6).map(tx => {
                  const Icon = categoryIcons[tx.category] || MoreHorizontal;
                  return (
                    <div key={tx.id} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "14px 16px", borderRadius: 14,
                      transition: "background 0.15s",
                      cursor: "default"
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: 12,
                          background: tx.type === "income" ? "rgba(107,203,119,0.12)" : "rgba(255,107,107,0.1)",
                          display: "flex", alignItems: "center", justifyContent: "center"
                        }}>
                          <Icon size={18} color={tx.type === "income" ? "#6BCB77" : "#FF6B6B"} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: 14, margin: "0 0 2px" }}>{tx.name}</p>
                          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", margin: 0 }}>{tx.category} · {tx.date}</p>
                        </div>
                      </div>
                      <span style={{
                        fontWeight: 700, fontSize: 16,
                        color: tx.type === "income" ? "#6BCB77" : "#FF6B6B"
                      }}>
                        {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === "transactions" && (
          <div style={{ opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s" }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, marginBottom: 24 }}>All Transactions</h2>
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, overflow: "hidden"
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    {["Name", "Category", "Date", "Type", "Amount", ""].map(h => (
                      <th key={h} style={{ padding: "16px 20px", textAlign: "left", fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, i) => {
                    const Icon = categoryIcons[tx.category] || MoreHorizontal;
                    return (
                      <tr key={tx.id} style={{
                        borderBottom: i < transactions.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                        transition: "background 0.15s"
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={{ padding: "14px 20px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: 10,
                              background: tx.type === "income" ? "rgba(107,203,119,0.12)" : "rgba(255,107,107,0.1)",
                              display: "flex", alignItems: "center", justifyContent: "center"
                            }}>
                              <Icon size={16} color={tx.type === "income" ? "#6BCB77" : "#FF6B6B"} />
                            </div>
                            <span style={{ fontWeight: 600, fontSize: 14 }}>{tx.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 20px", color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{tx.category}</td>
                        <td style={{ padding: "14px 20px", color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{tx.date}</td>
                        <td style={{ padding: "14px 20px" }}>
                          <span style={{
                            fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 6,
                            background: tx.type === "income" ? "rgba(107,203,119,0.12)" : "rgba(255,107,107,0.1)",
                            color: tx.type === "income" ? "#6BCB77" : "#FF6B6B",
                            textTransform: "capitalize"
                          }}>{tx.type}</span>
                        </td>
                        <td style={{ padding: "14px 20px", fontWeight: 700, color: tx.type === "income" ? "#6BCB77" : "#FF6B6B" }}>
                          {tx.type === "income" ? "+" : "-"}${tx.amount.toLocaleString()}
                        </td>
                        <td style={{ padding: "14px 20px" }}>
                          <button onClick={() => deleteTransaction(tx.id)} style={{
                            background: "rgba(255,107,107,0.1)", border: "none",
                            width: 32, height: 32, borderRadius: 8, cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: "#FF6B6B", transition: "background 0.15s"
                          }}
                            onMouseEnter={e => e.currentTarget.style.background = "rgba(255,107,107,0.25)"}
                            onMouseLeave={e => e.currentTarget.style.background = "rgba(255,107,107,0.1)"}
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BUDGETS TAB */}
        {activeTab === "budgets" && (
          <div style={{ opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s" }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, marginBottom: 24 }}>Budget Tracker</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
              {budgets.map((b, i) => {
                const pct = Math.round((b.spent / b.limit) * 100);
                const color = pct > 85 ? "#FF6B6B" : pct > 65 ? "#FFD93D" : "#6BCB77";
                const Icon = categoryIcons[b.category] || MoreHorizontal;
                return (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 20, padding: 24,
                    transition: "transform 0.2s"
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: 12,
                          background: `${color}1a`,
                          display: "flex", alignItems: "center", justifyContent: "center"
                        }}>
                          <Icon size={18} color={color} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>{b.category}</p>
                          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", margin: 0 }}>Monthly budget</p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontWeight: 700, fontSize: 20, margin: 0 }}>${b.spent}</p>
                        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", margin: 0 }}>of ${b.limit}</p>
                      </div>
                    </div>

                    <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 100, height: 6, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 100,
                        width: `${Math.min(pct, 100)}%`,
                        background: pct > 85 ? "linear-gradient(90deg, #FF9F43, #FF6B6B)" :
                          pct > 65 ? "linear-gradient(90deg, #FFD93D, #FF9F43)" :
                            "linear-gradient(90deg, #00C9FF, #6BCB77)",
                        transition: "width 1s ease"
                      }} />
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{pct}% used</span>
                      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>${b.limit - b.spent} remaining</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bar chart */}
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: 28
            }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Budget vs Spending</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={budgets} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="category" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="limit" fill="rgba(255,255,255,0.08)" radius={[6,6,0,0]} name="Budget" />
                  <Bar dataKey="spent" fill="#00C9FF" radius={[6,6,0,0]} name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }} onClick={() => setShowAddModal(false)}>
          <div style={{
            background: "#0e0e1e",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 24, padding: 36, width: 460,
            boxShadow: "0 40px 100px rgba(0,0,0,0.6)"
          }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 28 }}>
              Add Transaction
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Transaction Name", key: "name", type: "text", placeholder: "e.g. Netflix Subscription" },
                { label: "Amount ($)", key: "amount", type: "number", placeholder: "0.00" },
                { label: "Date", key: "date", type: "date", placeholder: "" },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500, display: "block", marginBottom: 8 }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={newTx[field.key]}
                    onChange={e => setNewTx(p => ({ ...p, [field.key]: e.target.value }))}
                    style={{
                      width: "100%", padding: "12px 16px", borderRadius: 12,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#fff", fontSize: 14, outline: "none",
                      fontFamily: "'DM Sans', sans-serif",
                      boxSizing: "border-box",
                      colorScheme: "dark"
                    }}
                  />
                </div>
              ))}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500, display: "block", marginBottom: 8 }}>Type</label>
                  <select value={newTx.type} onChange={e => setNewTx(p => ({ ...p, type: e.target.value }))} style={{
                    width: "100%", padding: "12px 16px", borderRadius: 12,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff", fontSize: 14, outline: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    colorScheme: "dark"
                  }}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500, display: "block", marginBottom: 8 }}>Category</label>
                  <select value={newTx.category} onChange={e => setNewTx(p => ({ ...p, category: e.target.value }))} style={{
                    width: "100%", padding: "12px 16px", borderRadius: 12,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff", fontSize: 14, outline: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    colorScheme: "dark"
                  }}>
                    {Object.keys(categoryIcons).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button onClick={() => setShowAddModal(false)} style={{
                  flex: 1, padding: "14px", borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "transparent", color: "rgba(255,255,255,0.6)",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif"
                }}>Cancel</button>
                <button onClick={addTransaction} style={{
                  flex: 2, padding: "14px", borderRadius: 12, border: "none",
                  background: "linear-gradient(135deg, #00C9FF, #0077FF)",
                  color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif"
                }}>Add Transaction</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
