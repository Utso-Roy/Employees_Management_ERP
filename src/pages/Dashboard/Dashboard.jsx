import { ChartNoAxesCombined, Package, ShoppingCart, Wallet } from "lucide-react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { MetricCard, PageHeader, StatusBadge, TableRegion } from "../../Components/Presentation";

const Dashboard = () => {
  const summary = [
    {
      title: "Total Products",
      value: "1,245",
      icon: Package,
    },
    {
      title: "Total Sales",
      value: "$12,450",
      icon: ShoppingCart,
    },
    {
      title: "Total Expenses",
      value: "$8,320",
      icon: Wallet,
    },
    {
      title: "Net Profit",
      value: "$4,130",
      icon: ChartNoAxesCombined,
    },
  ];

  const transactions = [
    {
      id: 1,
      product: "Rice 25kg",
      type: "Sale",
      amount: "$250",
      date: "2025-10-24",
      status: "Completed",
    },
    {
      id: 2,
      product: "Oil 5L",
      type: "Expense",
      amount: "$120",
      date: "2025-10-23",
      status: "Pending",
    },
    {
      id: 3,
      product: "Salt 10kg",
      type: "Sale",
      amount: "$90",
      date: "2025-10-22",
      status: "Completed",
    },
    {
      id: 4,
      product: "Sugar 20kg",
      type: "Expense",
      amount: "$140",
      date: "2025-10-21",
      status: "Completed",
    },
  ];

  return (
    <div>
      <PageHeader title="Store overview" description="Review inventory, sales, and recent transactions." />
      <div className="metrics-grid">
        {summary.map(({ title, value, icon }) => {
          const Icon = icon;
          return <MetricCard key={title} label={title} value={value} icon={<Icon />} />;
        })}
      </div>
      <section className="panel">
        <h2 className="section-heading panel-padding">Recent transactions</h2>
        <TableRegion label="Recent transactions">
          <DataTable value={transactions} rows={5} paginator paginatorTemplate="PrevPageLink PageLinks NextPageLink" emptyMessage="No transactions found.">
            <Column field="id" header="#" />
            <Column field="product" header="Product" />
            <Column field="type" header="Type" />
            <Column field="amount" header="Amount" className="numeric" />
            <Column field="date" header="Date" />
            <Column field="status" header="Status" body={(row) => (
              <StatusBadge tone={row.status === "Completed" ? "success" : "warning"}>{row.status}</StatusBadge>
            )} />
          </DataTable>
        </TableRegion>
      </section>
    </div>
  );
};

export default Dashboard;
