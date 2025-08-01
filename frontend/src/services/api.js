const BASE_URL = "http://localhost:8000";

export const getStreams = async () => {
  const res = await fetch(`${BASE_URL}/streams`);
  return res.json();
};

export const getModelOutput = async (streamId) => {
  const res = await fetch(`${BASE_URL}/model-output/${streamId}`);
  return res.json();
};

