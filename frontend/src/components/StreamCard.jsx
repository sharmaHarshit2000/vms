const StreamCard = ({ streamId, data }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-2">{streamId}</h2>
      <ul>
        {data ? (
          Object.entries(data).map(([key, value]) => (
            <li key={key}>
              <strong>{key}</strong>: {value}
            </li>
          ))
        ) : (
          <li>Loading...</li>
        )}
      </ul>
    </div>
  );
};

export default StreamCard;
