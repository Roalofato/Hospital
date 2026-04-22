"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { name: "Ene", total: 240 },
  { name: "Feb", total: 300 },
  { name: "Mar", total: 200 },
  { name: "Abr", total: 278 },
  { name: "May", total: 189 },
  { name: "Jun", total: 239 },
  { name: "Jul", total: 349 },
  { name: "Ago", total: 280 },
  { name: "Sep", total: 320 },
  { name: "Oct", total: 290 },
  { name: "Nov", total: 310 },
  { name: "Dic", total: 380 },
];

const OverviewChart: React.FC = () => {
  return (
    <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <CardTitle>Pacientes por Mes</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--accent))", radius: 8 }}
              contentStyle={{
                borderRadius: "8px",
                borderColor: "hsl(var(--border))",
                backgroundColor: "hsl(var(--card))",
                color: "hsl(var(--foreground))",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              itemStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Bar
              dataKey="total"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              className="fill-primary"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default OverviewChart;