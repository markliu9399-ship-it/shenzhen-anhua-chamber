import "dotenv/config";
import path from "path";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { Articles } from "./payload/collections/Articles";
import { Media } from "./payload/collections/Media";
import { Users } from "./payload/collections/Users";

const rootDir = path.resolve(process.cwd());

if (!process.env.PAYLOAD_SECRET) {
  throw new Error("PAYLOAD_SECRET is missing. Copy .env.example to .env and set a secret.");
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env and start PostgreSQL.");
}

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  routes: {
    admin: "/admin",
    api: "/api",
  },
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— 深圳安化商会",
    },
    importMap: {
      baseDir: rootDir,
      importMapFile: path.resolve(rootDir, "app/(payload)/admin/importMap.js"),
    },
  },
  collections: [Users, Media, Articles],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(rootDir, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
  }),
  sharp,
  upload: {
    limits: {
      fileSize: 5_000_000,
    },
  },
});
