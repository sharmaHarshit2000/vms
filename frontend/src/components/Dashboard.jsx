import  { useEffect, useState } from "react";
import StreamCard from "./StreamCard";
import { getStreams, getModelOutput } from "../services/api";

const Dashboard = () => {
  const [streams, setStreams] = useState([]);
  const [outputs, setOutputs] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getStreams();
        setStreams(data.active_streams || []);
        data.active_streams.forEach(async (id) => {
          const out = await getModelOutput(id);
          setOutputs((prev) => ({ ...prev, [id]: out.models || [] }));
        });
      } catch (error) {
        console.error("Error fetching streams:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">Live Streams</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {streams.length > 0 ? (
          streams.map((streamId) => (
            <StreamCard key={streamId} streamId={streamId} data={outputs[streamId]} />
          ))
        ) : (
          <p className="text-gray-500 col-span-full">No active streams found.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
