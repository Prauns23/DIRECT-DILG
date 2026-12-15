import "dotenv/config";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing. Copy .env.example to .env and configure the development database.");
}

const roles = [
  { id: "role_system_admin", key: "system_admin", name: "Administrator", description: "Built-in system administration role." },
  { id: "role_records_officer", key: "records_officer", name: "Records Officer", description: "Sample role for records management staff." },
  { id: "role_staff", key: "staff", name: "Staff", description: "Sample role for standard system users." },
];

const positions = [
  { id: "position_system_admin", key: "system_administrator", name: "System Administrator", description: "Sample position title." },
  { id: "position_records_officer", key: "records_officer", name: "Records Officer", description: "Sample position title." },
  { id: "position_office_staff", key: "office_staff", name: "Office Staff", description: "Sample position title." },
];

const pool = new Pool({ connectionString, max: 1 });

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const roleSql = [
      "INSERT INTO public.roles (id, key, name, description, is_system, is_active, created_at, updated_at)",
      "VALUES ($1, $2, $3, $4, TRUE, TRUE, NOW(), NOW())",
      "ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description,",
      "is_system = TRUE, is_active = TRUE, updated_at = NOW()",
    ].join(" ");
    for (const role of roles) {
      await client.query(roleSql, [role.id, role.key, role.name, role.description]);
    }
    const positionSql = [
      "INSERT INTO public.positions (id, key, name, description, is_active, created_at, updated_at)",
      "VALUES ($1, $2, $3, $4, TRUE, NOW(), NOW())",
      "ON CONFLICT (key) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description,",
      "is_active = TRUE, updated_at = NOW()",
    ].join(" ");
    for (const position of positions) {
      await client.query(positionSql, [position.id, position.key, position.name, position.description]);
    }
    await client.query("COMMIT");
    console.log("Seeded " + roles.length + " roles and " + positions.length + " positions.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}
seed().catch((error) => {
  console.error("Admin sample-data seed failed:", error);
  process.exitCode = 1;
});
