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
  "#06B6D4",
  "#10B981",
  "#F43F5E",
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
            {timelineData.length === 0 ? 
            (<div className="h-full flex justify-center items-center">
                <h1 className="text-xl md:text-2xl font-bold text-[#244D3f]">No Activity Yet!</h1>
            </div>) 
            :
            (<ResponsiveContainer width="100%" height="90%">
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
            </ResponsiveContainer>)}
          </div>
        </div>
      </div>
    );
};

export default Stats;