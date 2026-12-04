// Sobe o MongoDB (Docker), a API e o frontend com um único comando: npm run dev
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";

const isWindows = process.platform === "win32";

if (!existsSync("backend/.env")) {
    copyFileSync("backend/.env.example", "backend/.env");
    console.log("backend/.env criado a partir de backend/.env.example.");
}

const docker = spawnSync("docker", ["compose", "up", "-d"], { stdio: "inherit" });
if (docker.status !== 0) {
    console.error("Não foi possível iniciar o MongoDB. O Docker Desktop está aberto?");
    process.exit(1);
}

const children = [
    spawn("npm", ["--prefix", "backend", "run", "dev"], { stdio: "inherit", shell: isWindows }),
    spawn("npm", ["--prefix", "frontend", "run", "dev"], { stdio: "inherit", shell: isWindows })
];

console.log("\nAPI: http://localhost:2904/api  ·  Site: http://localhost:5173\n");

// Se um dos processos terminar, encerra o outro também
for (const child of children) {
    child.on("exit", (code) => {
        for (const other of children) {
            if (other !== child && other.exitCode === null) other.kill();
        }
        process.exitCode = code ?? 0;
    });
}
