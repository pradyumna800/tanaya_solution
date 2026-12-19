import { createApp } from "./app";
import { getPort } from "./config";

const port = getPort();
const server = createApp().listen(port, () => {
  console.log(`WorkSphere API listening on http://localhost:${port}`);
});

function stop() {
  server.close(() => process.exit(0));
}
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
