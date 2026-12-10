'use client';

import { createContext, useState } from "react";

export const logContext = createContext(null);

const FriendsLogContext = ({ children }) => {

    const [timelineData, setTimelineData] = useState([]);

    const addTimelineEntry = (type, friend) => {

        const newActivity = {
          id: Date.now(),
          type: type,
          friend: friend,
          date: new Date().toLocaleDateString("en-US", {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
        };

        setTimelineData((prev) => [...prev, newActivity]);
    };

    return (
        <logContext.Provider value={{timelineData, addTimelineEntry}}>
            {children}
        </logContext.Provider>
    );
};

export default FriendsLogContext;
