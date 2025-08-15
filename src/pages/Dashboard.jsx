import React, { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  List,
  BarChart3,
  CheckCircle2,
  FileClock,
  ChevronRight,
  ShieldCheck,
  ClipboardList,
  CirclePause,
  FileWarning,
} from "lucide-react";

const Card = ({ className = "", children }) => (
  <div
    className={`bg-white rounded-xl shadow-sm border border-gray-200 ${className}`}
  >
    {children}
  </div>
);

const Toggle = ({ options, value, onChange }) => (
  <div className="inline-flex p-1 bg-gray-100 rounded-lg">
    {options.map((opt) => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`px-3 py-1 rounded-md text-sm font-medium transition ${
          value === opt
            ? "bg-white shadow text-gray-900"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);

export default function Dashboard() {
  const [dayView, setDayView] = useState("Today");
  const [segment, setSegment] = useState("Individual");

  const totals = {
    total: 3456,
    newKyc: 3000,
    newKycTrend: 12,
    modifiedKyc: 456,
    modifiedTrend: -10,
    myKRA: 400,
    interop: 56,
  };

  const chartData = useMemo(
    () => [
      { name: "Individual", Today: 420, Yesterday: 360 },
      { name: "Non Individual", Today: 300, Yesterday: 250 },
    ],
    []
  );

  const statusData = {
    Today: {
      Individual: [
        { label: "KYC Initiated", value: 234, icon: CheckCircle2 },
        { label: "Under Process", value: 45, icon: FileClock },
        { label: "Registered", value: 350, icon: ClipboardList },
        { label: "Validated", value: 654, icon: ShieldCheck },
        { label: "Hold", value: 269, icon: CirclePause },
        { label: "Docs Pending", value: 100, icon: FileWarning },
      ],
    },
  };

  const statuses = statusData[dayView][segment];

  return (
    <div className="space-y-2 w-[55vw]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Axis MF</h1>
        <div className="hidden sm:flex items-center text-sm text-gray-500">
          <span>Home</span>
          <ChevronRight className="w-4 h-4 mx-1.5" />
          <span className="text-gray-900">Dashboard</span>
        </div>
      </div>

      {/* Total KYCs */}
      <Card>
        <div className="flex items-center justify-between p-2">
          <div className="flex items-baseline gap-3">
            <span className="font-medium">Total KYCs</span>
            <span className="text-3xl font-bold">{totals.total}</span>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-gray-200">
              <BarChart3 className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg border border-gray-200">
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 px-4 pb ">
          {/* New KYC */}
          <div className="p-2 rounded-lg  bg-white">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              <div>
                <p className="text-sm text-gray-500">New KYC</p>
                <p className="text-2xl font-bold">{totals.newKyc}</p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-green-600 text-sm">
                <TrendingUp className="w-4 h-4" />
                {totals.newKycTrend}%
              </div>
            </div>
          </div>
          {/* Modified KYC */}
          <div className="p-2 rounded-lg  bg-white">
            <div className="flex items-center gap-3">
              <ClipboardList className="w-6 h-6 text-red-500" />
              <div>
                <p className="text-sm text-gray-500">Modified KYC</p>
                <p className="text-2xl font-bold">{totals.modifiedKyc}</p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-red-500 text-sm">
                <TrendingDown className="w-4 h-4" />
                {Math.abs(totals.modifiedTrend)}%
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Chart */}
      <Card>
        <div className="flex items-center justify-between p-3 pb-0 ">
          <h2 className="text-lg font-semibold">Daily Comparison</h2>
          <Toggle options={["Today", "Yesterday"]} value={dayView} onChange={setDayView} />
        </div>
        <div className="h-72 p-2 flex justify-center ">
          <ResponsiveContainer width="60%" height="100%" >
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Today" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={20}  />
              <Bar dataKey="Yesterday" fill="#A5B4FC" radius={[6, 6, 0, 0]} barSize={20}  />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Status Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statuses.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="p-2 flex items-center gap-3">
            <Icon className="w-6 h-6 text-gray-500 " />
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-xl font-semibold">{value}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
