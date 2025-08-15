import React, { useState } from "react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    RadialBarChart,
    RadialBar,
    Legend,
} from "recharts";

export default function CategoriesDashboard() {
    const [segment, setSegment] = useState("Individual");
    const [solicitedTab, setSolicitedTab] = useState("Solicited");

    const categoryData = [
        { name: "RI", Individual: 80, "Non Individual": 60 },
        { name: "NRI", Individual: 50, "Non Individual": 30 },
    ];

    const radialData = [
        { name: "No Of PANs Solicited", value: 3456, fill: "#00ACC1" },
        { name: "Received", value: 2800, fill: "#1565C0" },
        { name: "Consumed", value: 2000, fill: "#42A5F5" },
        { name: "Pending", value: 1200, fill: "#EF5350" },
    ];

    return (
        <div className="space-y text-sm w-[35vw]">
            {/* Categories */}
            <div className="bg-white rounded-xl shadow p-1">
                <div className="flex justify-between mb-4">
                    <h2 className="text-lg font-semibold">Categories</h2>
                    <div className="space-x-2">
                        {["Individual", "Non Individual"].map((opt) => (
                            <button
                                key={opt}
                                onClick={() => setSegment(opt)}
                                className={`px-4 py-1 rounded-lg ${segment === opt ? "bg-blue-500 text-white" : "bg-gray-100"
                                    }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={150}>
  <BarChart 
    data={categoryData} 
    barSize={10} 
    layout="vertical" // 👈 makes bars horizontal
  >
    <CartesianGrid strokeDasharray="3 3" horizontal={false} /> {/* disable horizontal grid lines */}
    <XAxis type="number" /> {/* value axis */}
    <YAxis dataKey="name" type="category" /> {/* category axis */}
    <Tooltip />
    <Bar dataKey={segment} fill="#1976D2" radius={[0, 10, 10, 0]} /> {/* adjust radius for horizontal */}
  </BarChart>
</ResponsiveContainer>

            </div>

            {/* Solicited/Unsolicited */}
            <div className="bg-white rounded-xl shadow p-2">
                <div className="flex justify-between mb-2">
                    <div className="flex space-x-4">
                        {["Solicited", "Unsolicited"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setSolicitedTab(tab)}
                                className={`border-b-2 pb-1 ${solicitedTab === tab
                                    ? "border-blue-500 text-blue-500"
                                    : "border-transparent text-gray-500"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="space-x-2  ">
                        {["Individual", "Non Individual"].map((opt) => (
                            <button
                                key={opt}
                                onClick={() => setSegment(opt)}
                                className={`px-4 py-1 rounded-lg ${segment === opt ? "bg-blue-500 text-white" : "bg-gray-100"
                                    }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex items-start">
                    <ResponsiveContainer width="100%" height={300} >
                        <RadialBarChart
                            innerRadius="30%"
                            outerRadius="70%"
                            data={radialData}
                            startAngle={90}
                            endAngle={-270}

                           
                        >
                            <RadialBar
                                minAngle={15}
                                clockWise
                                dataKey="value"
                                cornerRadius={10}
                            
                            />
                            <Legend
                                iconSize={10}
                                layout="vertical"
                                verticalAlign="middle"
                                align="right"
                                wrapperStyle={{
                                    fontSize: "13px",   // font size
                                    paddingLeft: "50px",
                                    
                                 
                                    // space between chart and legend
                                }}
                            />
                        </RadialBarChart>
                    </ResponsiveContainer>
                </div>

                {/* Stats */}
                <div className="mt-6 space-y-2 text-sm ">
                    <div>
                        <p className="font-medium">No. Of PANs Solicited: 956</p>
                        <p className="text-gray-500">
                            400 KFin KRA • 250 With Image • 256 Without Image
                        </p>
                    </div>
                    <div>
                        <p className="font-medium">Data Received: 320</p>
                        <p className="text-gray-500">
                            300 KFin KRA • 100 With Image • 20 Without Image
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
