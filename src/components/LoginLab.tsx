"use client";

import { FormEvent, useMemo, useState } from "react";

type Mode = "vulnerable" | "secure";

const DEFAULT_API_URL = "http://localhost:4000";

export function LoginLab() {
  const [mode, setMode] = useState<Mode>("vulnerable");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("password");
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [currentTable, setCurrentTable] = useState("usuarios");
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [tableLoading, setTableLoading] = useState(false);
  const tables = [
    "usuarios",
    "clientes",
    "cuentas_bancarias",
    "prestamos",
    "transacciones",
    "tarjetas",
  ];

  const apiUrl = useMemo(
    () => process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL,
    [],
  );

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const response = await fetch(`${apiUrl}/api/auth/login/${mode}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message: string;
      };

      setResult(data.message);
      setAuthenticated(data.ok);
      if (data.ok) {
        await loadTable("usuarios");
      }
    } catch {
      setAuthenticated(false);
      setResult("No fue posible conectar con el sistema central.");
    } finally {
      setLoading(false);
    }
  };

  const loadTable = async (table: string) => {
    setTableLoading(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/data/${table}?limit=1000&offset=0`,
      );
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        rows?: Array<Record<string, unknown>>;
        total?: number;
      };
      if (!data.ok || !data.rows) {
        setResult(data.message ?? "No fue posible cargar los registros.");
        return;
      }
      setCurrentTable(table);
      setRows(data.rows);
      setTotalRows(data.total ?? 0);
    } catch {
      setResult("Error en la consulta de base de datos.");
    } finally {
      setTableLoading(false);
    }
  };

  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <article className="card slide-up">
      <div className="login-header">
        <h2>Acceso a Banca en Línea</h2>
        <p className="hint">Ingresa tus credenciales para continuar</p>
      </div>

      <div className="mode-switch">
        <button
          type="button"
          className={mode === "vulnerable" ? "active" : ""}
          onClick={() => setMode("vulnerable")}
        >
          Acceso Clásico
        </button>
        <button
          type="button"
          className={mode === "secure" ? "active" : ""}
          onClick={() => setMode("secure")}
        >
          Acceso Protegido
        </button>
      </div>

      {mode === "vulnerable" ? (
        <div className="lab-hint">
          <strong>⚠️ Modo Clásico:</strong> Utiliza validación directa en DB. 
          Ideal para demostraciones de inyección SQL controladas.
        </div>
      ) : (
        <div className="lab-hint">
          <strong>✅ Modo Protegido:</strong> Utiliza sentencias preparadas. 
          Blindado contra ataques de inyección de parámetros.
        </div>
      )}

      <form className="login-form" onSubmit={submit}>
        <div className="input-group">
          <label htmlFor="username">Nombre de Usuario</label>
          <input
            id="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Ej: admin"
            autoCorrect="off"
            spellCheck={false}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Contraseña de Seguridad</label>
          <input
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            type="password"
            autoCorrect="off"
            spellCheck={false}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Validando identidad..." : "Iniciar Sesión"}
        </button>

        {result ? <div className="result">{result}</div> : null}
      </form>

      {authenticated ? (
        <section className="data-panel">
          <div className="data-top">
            <div>
              <h3>Consola de Administración</h3>
              <p className="hint">
                Mostrando tabla: <strong>{currentTable}</strong>
              </p>
            </div>
            <div className="badge">
              {totalRows} Registros encontrados
            </div>
          </div>

          <div className="table-tabs">
            {tables.map((table) => (
              <button
                key={table}
                type="button"
                className={currentTable === table ? "active" : ""}
                onClick={() => loadTable(table)}
              >
                {table.charAt(0).toUpperCase() + table.slice(1).replace("_", " ")}
              </button>
            ))}
          </div>

          <div className="table-wrap">
            {tableLoading ? (
              <div style={{ padding: "2rem", textAlign: "center" }}>
                <p className="hint">Consultando base de datos...</p>
              </div>
            ) : rows.length === 0 ? (
              <div style={{ padding: "2rem", textAlign: "center" }}>
                <p className="hint">No se encontraron registros en esta tabla.</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column}>{column.replace("_", " ")}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={`${currentTable}-${index}`}>
                      {columns.map((column) => (
                        <td key={`${index}-${column}`}>
                          {String(row[column] ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      ) : null}
    </article>
  );
}
