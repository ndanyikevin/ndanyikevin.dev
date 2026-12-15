import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import serverModule from "../dist/server/server.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, "../dist/client");
const port = Number(process.env.PORT || 3000);

const handler = serverModule.fetch ?? serverModule.default?.fetch ?? serverModule.default;

const httpServer = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host || `localhost:${port}`}`);

    // Serve static files from dist/client if they exist
    const filePath = path.join(clientDir, decodeURIComponent(url.pathname));
    if (
        filePath.startsWith(clientDir) &&
        fs.existsSync(filePath) &&
        fs.statSync(filePath).isFile()
    ) {
        fs.createReadStream(filePath).pipe(res);
        return;
    }

    if (typeof handler !== "function") {
        res.statusCode = 500;
        res.end("SSR handler not found on dist/server/server.js");
        return;
    }

    const webRequest = new Request(url, {
        method: req.method,
        headers: req.headers,
    });

    const webResponse = await handler(webRequest);
    res.statusCode = webResponse.status;
    webResponse.headers.forEach((value, key) => {
        res.setHeader(key, value);
    });

    if (webResponse.body) {
        const buffer = Buffer.from(await webResponse.arrayBuffer());
        res.end(buffer);
    } else {
        res.end();
    }
});

httpServer.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});