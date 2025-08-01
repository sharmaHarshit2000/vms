import React, { useEffect, useState } from "react";
import StreamCard from "./StreamCard";
import { getStreams, getModelOutput } from "../services/api";

const Dashboard = () => {
  const [streams, setStreams] = useState([]);
  const [outputs, setOutputs] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const data = await getStreams();
      setStreams(data.active_streams);
      data.active_streams.forEach(async (id) => {
        const out = await getModelOutput(id);
        setOutputs((prev) => ({ ...prev, [id]: out.models }));
      });
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {streams.map((streamId) => (
        <StreamCard key={streamId} streamId={streamId} data={outputs[streamId]} />
      ))}
    </div>
  );
};

export default Dashboard;