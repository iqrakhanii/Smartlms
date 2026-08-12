"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


const performanceData = [
  {
    subject: "React",
    score: 85,
  },
  {
    subject: "AI",
    score: 78,
  },
  {
    subject: "Data Science",
    score: 92,
  },
  {
    subject: "Next.js",
    score: 88,
  },
];


const courseData = [
  {
    name: "Completed",
    value: 70,
  },
  {
    name: "Remaining",
    value: 30,
  },
];


const COLORS = [
  "#2563eb",
  "#e2e8f0",
];


export default function AnalyticsChart() {

  return (

    <div className="grid gap-8 lg:grid-cols-2">


      {/* Bar Chart */}

      <div className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-bold">
          Subject Performance
        </h2>


        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={performanceData}>

            <XAxis dataKey="subject"/>

            <YAxis/>

            <Tooltip/>

            <Bar
              dataKey="score"
              fill="#2563eb"
              radius={[8,8,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>


      </div>



      {/* Pie Chart */}

      <div className="rounded-2xl bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-bold">
          Course Completion
        </h2>


        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={courseData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >

              {courseData.map((entry,index)=>(
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}

            </Pie>


            <Tooltip/>

          </PieChart>


        </ResponsiveContainer>


      </div>


    </div>

  );
}