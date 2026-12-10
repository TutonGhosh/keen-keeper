"use client";

import { useContext } from "react";
import { logContext } from '../context/FriendsLogContext';
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Colors= [
  "#AEE256",
  "#E25668",
  "#5668E2",
];


const Stats = () => {
    const {timelineData} = useContext(logContext);

    const data = [
        {
            type: 'Call',
            count: timelineData.filter((item) => item.type === 'Call').length
        },
        {
            type: 'Text',
            count: timelineData.filter((item) => item.type === 'Text').length
        },
        {
            type: 'Video',
            count: timelineData.filter((item) => item.type === 'Video').length
        }
    ]
    return (
      <div>
        <div className="my-27 md:my-25 p-5 md:max-w-4/5 md:mx-auto">
          <h1 className="text-2xl font-bold">Friendship Analytics</h1>
          <div className="my-10 w-full h-100 bg-[#F8FAFC] rounded-xl">
            <ResponsiveContainer width="100%" height="90%">
              <PieChart>
                <Pie
                  data={data}
                  nameKey="type"
                  dataKey="count"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.type}
                      fill={Colors[index % Colors.length]}
                      stroke="white"
                      strokeWidth={2}
                    ></Cell>
                  ))}
                </Pie>
                <Tooltip></Tooltip>
                <Legend></Legend>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
};

export default Stats;