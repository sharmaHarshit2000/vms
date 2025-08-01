import threading
import cv2

class StreamManager:
    def __init__(self):
        self.streams = {}

    def _capture(self, stream_id):
        cap = cv2.VideoCapture(f"sample_videos/{stream_id}.mp4")
        while stream_id in self.streams:
            ret, frame = cap.read()
            if not ret:
                break
            self.streams[stream_id] = frame
        cap.release()

    def add_stream(self, stream_id):
        if stream_id not in self.streams:
            self.streams[stream_id] = None
            threading.Thread(target=self._capture, args=(stream_id,), daemon=True).start()

    def remove_stream(self, stream_id):
        if stream_id in self.streams:
            del self.streams[stream_id]

    def get_active_streams(self):
        return list(self.streams.keys())

    def get_frame(self, stream_id):
        return self.streams.get(stream_id)
