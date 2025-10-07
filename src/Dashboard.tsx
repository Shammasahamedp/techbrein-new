import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts";
import { FaCog } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Dashboard = () => {
  // ----- Sample data -----

//   const navigate = useNavigate()
  const lineData = [
    { name: "1 Jan", thisMonth: 5, lastMonth: 4 },
    { name: "3 Jan", thisMonth: 7, lastMonth: 6 },
    { name: "5 Jan", thisMonth: 6, lastMonth: 5 },
    { name: "7 Jan", thisMonth: 10, lastMonth: 8 },
    { name: "9 Jan", thisMonth: 9, lastMonth: 11 },
    { name: "11 Jan", thisMonth: 12, lastMonth: 13 },
  ];

  const barData = [
    { name: "Bugs", value: 12 },
    { name: "Features", value: 18 },
    { name: "Update", value: 15 },
    { name: "Review", value: 8 },
    { name: "Request", value: 10 },
    { name: "Tasks", value: 16 },
  ];

  const pieData = [
    { name: "Pending", value: 52.1, color: "#000000" },
    { name: "In Progress", value: 22.8, color: "#60a5fa" },
    { name: "In Review", value: 13.9, color: "#34d399" },
    { name: "Done", value: 11.2, color: "#93c5fd" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-16 bg-white border-r flex flex-col items-center py-4 space-y-6 shadow-sm">
        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
          
        </div>
        <div className="flex flex-col space-y-5 text-gray-400">
          <i  className="fa-solid fa-table-columns text-xl"><FaCog/></i>
          <i className="fa-solid fa-comments text-xl"></i>
          <i className="fa-solid fa-gear text-xl"></i>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6">
          <button className="bg-gray-800 text-white px-4 py-1 rounded-md">This Month</button>
          <button className="bg-gray-200 px-4 py-1 rounded-md">This Week</button>
          <button className="bg-gray-200 px-4 py-1 rounded-md">This Year</button>
        </div>

        {/* Top Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { title: "Completed Tasks", value: 25, change: "+11.01%" },
            { title: "Overdue Tasks", value: 6, change: "-0.03%" },
            { title: "Tasks Created", value: 36, change: "+15.03%" },
            { title: "Open Tasks", value: 5, change: "+6.08%" },
          ].map((card, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="text-sm text-gray-500">{card.title}</h3>
              <div className="flex items-end justify-between">
                <h2 className="text-2xl font-semibold">{card.value}</h2>
                <p
                  className={`text-sm ${
                    card.change.startsWith("+") ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {card.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-3 gap-6">
          {/* Line Chart */}
          <div className="col-span-2 bg-white p-4 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-2">Total Tasks</h3>
            <LineChart width={600} height={250} data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="thisMonth" stroke="#60a5fa" />
              <Line type="monotone" dataKey="lastMonth" stroke="#c084fc" />
            </LineChart>
          </div>

          {/* Project Progress */}
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-3">Project Progress</h3>
            <ul className="space-y-2 text-sm">
              {["PMS", "Project 1", "Project 2", "Project 3", "Project 4", "Project 5"].map(
                (proj, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{proj}</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-500 h-2"
                        style={{ width: `${30 + i * 10}%` }}
                      ></div>
                    </div>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Task Types + Progress */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          {/* Bar Chart */}
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-2">Task Types</h3>
            <BarChart width={400} height={250} data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#60a5fa" radius={[4, 4, 0, 0]} />
            </BarChart>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-col items-center">
            <h3 className="font-semibold mb-4">Task Progress</h3>
            <PieChart width={300} height={250}>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-80 bg-gradient-to-b from-blue-100 to-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-6">Ask PMS AI anything</h2>
          <div className="space-y-3">
            <button className="w-full bg-white border rounded-md py-2 hover:bg-blue-50">
              Summarize today's progress.
            </button>
            <button className="w-full bg-white border rounded-md py-2 hover:bg-blue-50">
              What are this week’s overdue tasks?
            </button>
          </div>
        </div>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Ask AI"
            className="w-full border rounded-md p-2"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

