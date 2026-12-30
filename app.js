const salesData = [
  { order: "ORD-101", month: "January", category: "Accessories", region: "South", sales: 2600, profit: 780 },
  { order: "ORD-102", month: "January", category: "Accessories", region: "North", sales: 1300, profit: 390 },
  { order: "ORD-103", month: "January", category: "Accessories", region: "East", sales: 4350, profit: 1305 },
  { order: "ORD-104", month: "January", category: "Peripherals", region: "West", sales: 6400, profit: 1920 },
  { order: "ORD-105", month: "February", category: "Accessories", region: "South", sales: 5500, profit: 1650 },
  { order: "ORD-106", month: "February", category: "Accessories", region: "North", sales: 3300, profit: 990 },
  { order: "ORD-107", month: "February", category: "Cables", region: "West", sales: 2700, profit: 945 },
  { order: "ORD-108", month: "February", category: "Accessories", region: "South", sales: 5800, profit: 1740 },
  { order: "ORD-109", month: "March", category: "Accessories", region: "East", sales: 3250, profit: 975 },
  { order: "ORD-110", month: "March", category: "Peripherals", region: "South", sales: 9600, profit: 2880 },
  { order: "ORD-111", month: "March", category: "Peripherals", region: "North", sales: 4800, profit: 1440 },
  { order: "ORD-112", month: "March", category: "Cables", region: "West", sales: 3600, profit: 1260 }
];

let regionChart, categoryChart, monthChart;

function groupSum(rows, key, valKey) {
  return rows.reduce((acc, r) => {
    acc[r[key]] = (acc[r[key]] || 0) + r[valKey];
    return acc;
  }, {});
}

function render() {
  const region = document.getElementById("regionFilter").value;
  const month = document.getElementById("monthFilter").value;
  const filtered = salesData.filter(r =>
    (region === "All" || r.region === region) &&
    (month === "All" || r.month === month)
  );

  const totalSales = filtered.reduce((s, r) => s + r.sales, 0);
  const totalProfit = filtered.reduce((s, r) => s + r.profit, 0);
  const totalOrders = new Set(filtered.map(r => r.order)).size;

  document.getElementById("kpiSales").textContent = "₹" + Math.round(totalSales / 1000) + "K";
  document.getElementById("kpiProfit").textContent = "₹" + Math.round(totalProfit / 1000) + "K";
  document.getElementById("kpiOrders").textContent = totalOrders;

  const byRegion = groupSum(filtered, "region", "sales");
  const byCat = groupSum(filtered, "category", "sales");
  const byMonth = groupSum(filtered, "month", "profit");

  if (regionChart) regionChart.destroy();
  if (categoryChart) categoryChart.destroy();
  if (monthChart) monthChart.destroy();

  regionChart = new Chart(document.getElementById("regionChart"), {
    type: "bar",
    data: { labels: Object.keys(byRegion), datasets: [{ label: "Sales (INR)", data: Object.values(byRegion), backgroundColor: "#2563eb" }] },
    options: { indexAxis: "y" }
  });
  categoryChart = new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: { labels: Object.keys(byCat), datasets: [{ data: Object.values(byCat), backgroundColor: ["#2563eb", "#f97316", "#0f766e"] }] }
  });
  monthChart = new Chart(document.getElementById("monthChart"), {
    type: "bar",
    data: { labels: Object.keys(byMonth), datasets: [{ label: "Profit (INR)", data: Object.values(byMonth), backgroundColor: "#0ea5e9" }] }
  });
}

document.getElementById("regionFilter").addEventListener("change", render);
document.getElementById("monthFilter").addEventListener("change", render);
render();
