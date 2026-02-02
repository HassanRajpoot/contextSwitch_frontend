// src/pages/Insights.js
import { useEffect, useState } from "react";
import api from "../api/axios";
import { PieChart, Pie, Tooltip, Cell } from "recharts";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export default function Insights() {
    const [insights, setInsights] = useState({});

    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const fetchInsights = async () => {
            try {
                // Fetch basic stats (keep existing endpoint for stats)
                const resStats = await api.get("sessions/insights/");
                setInsights(resStats.data);

                // Fetch all sessions to calculate distribution (limit to recent 100 for performance if needed, or all)
                const resSessions = await api.get("sessions/");

                // Aggregate reasons
                const reasonCounts = {};
                resSessions.data.forEach(session => {
                    const r = session.switch_reason;
                    if (r) {
                        reasonCounts[r] = (reasonCounts[r] || 0) + 1;
                    }
                });

                // Format for chart
                const formattedData = Object.keys(reasonCounts).map(key => ({
                    name: key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' '),
                    value: reasonCounts[key]
                }));

                if (formattedData.length === 0) {
                    setChartData([{ name: "No Data", value: 1 }]);
                } else {
                    setChartData(formattedData);
                }

            } catch (err) {
                console.log(err);
            }
        };
        fetchInsights();
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-semibold mb-4">Productivity Insights</h1>
            <PieChart width={300} height={300}>
                <Pie dataKey="value" data={chartData} cx={150} cy={150} outerRadius={80} fill="#6366F1" label>
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
            <div className="mt-6">
                <p>Total sessions today: {insights.total_sessions}</p>
                <p>Total switches: {insights.switch_count}</p>
            </div>
        </div>
    );
}
