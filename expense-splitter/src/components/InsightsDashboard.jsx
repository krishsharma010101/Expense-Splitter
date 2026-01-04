import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

const COLORS = {
  paid: "rgba(99, 102, 241, 0.8)",    
  share: "rgba(16, 185, 129, 0.8)",    
  paidBorder: "rgb(99, 102, 241)",
  shareBorder: "rgb(16, 185, 129)"
};

const PIE_COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899"
];


const commonOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "bottom"
    }
  }
};

const InsightsDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/insights", {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p className="p-6">Loading insights...</p>;


  const groupLabels = Object.keys(data.groupInsights);
  const groupValues = Object.values(data.groupInsights);

  const groupChartData = {
    labels: groupLabels,
    datasets: [
      {
        label: "Paid",
        data: groupValues.map(g => g.paid),
        backgroundColor: COLORS.paid,
        borderColor: COLORS.paidBorder
      },
      {
        label: "Share",
        data: groupValues.map(g => g.share),
        backgroundColor: COLORS.share,
        borderColor: COLORS.shareBorder
      }
    ]
  };

  const categoryChartData = {
    labels: Object.keys(data.categoryInsights),
    datasets: [
      {
        data: Object.values(data.categoryInsights).map(c => c.paid),
        backgroundColor: PIE_COLORS,
        borderWidth: 1
      }
    ]
  };

  
  const monthlyLabels = Object.keys(data.monthlyTrends).sort();

  const monthlyChartData = {
    labels: monthlyLabels,
    datasets: [
      {
        label: "Paid",
        data: monthlyLabels.map(m => data.monthlyTrends[m].paid),
        borderColor: COLORS.paidBorder,
        backgroundColor: COLORS.paid,
        tension: 0.3
      },
      {
        label: "Share",
        data: monthlyLabels.map(m => data.monthlyTrends[m].share),
        borderColor: COLORS.shareBorder,
        backgroundColor: COLORS.share,
        tension: 0.3
      }
    ]
  };

  
  const weeklyLabels = Object.keys(data.weeklyTrends).sort();

  const weeklyChartData = {
    labels: weeklyLabels,
    datasets: [
      {
        label: "Paid",
        data: weeklyLabels.map(w => data.weeklyTrends[w].paid),
        borderColor: COLORS.paidBorder,
        backgroundColor: COLORS.paid,
        tension: 0.3
      },
      {
        label: "Share",
        data: weeklyLabels.map(w => data.weeklyTrends[w].share),
        borderColor: COLORS.shareBorder,
        backgroundColor: COLORS.share,
        tension: 0.3
      }
    ]
  };

  return (
    <div className="p-6 space-y-12">

      <section>
        <h2 className="text-xl font-semibold mb-4">
          Spending per Group
        </h2>
        <div className="max-w-4xl">
          <Bar data={groupChartData} options={commonOptions} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">
          Category Breakdown
        </h2>
        <div className="max-w-sm">
          <Pie data={categoryChartData} options={commonOptions} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">
          Monthly Trends
        </h2>
        <div className="max-w-4xl">
          <Line data={monthlyChartData} options={commonOptions} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">
          Weekly Trends
        </h2>
        <div className="max-w-4xl">
          <Line data={weeklyChartData} options={commonOptions} />
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <p className="text-gray-500">You Paid</p>
          <p className="text-xl font-bold">
            ₹{data.totalPaid.toFixed(2)}
          </p>
        </div>

        <div className="card p-4">
          <p className="text-gray-500">Your Share</p>
          <p className="text-xl font-bold">
            ₹{data.totalShare.toFixed(2)}
          </p>
        </div>

        <div className={`card p-4 ${data.net >= 0 ? "text-green-600" : "text-red-600"}`}>
          <p className="text-gray-500">Net</p>
          <p className="text-xl font-bold">
            ₹{data.net.toFixed(2)}
          </p>
        </div>
      </section>

    </div>
  );
};

export default InsightsDashboard;
