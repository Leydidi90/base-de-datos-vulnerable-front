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
      setResult("No fue posible conectar con el backend.");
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
        setResult(data.message ?? "No fue posible cargar datos de tabla.");
        return;
      }
      setCurrentTable(table);
      setRows(data.rows);
      setTotalRows(data.total ?? 0);
    } catch {
      setResult("Error al consultar datos de tablas.");
    } finally {
      setTableLoading(false);
    }
  };

  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <article className="card slide-up delay-4">
      <h2>Acceso a banca en línea</h2>
      <p className="hint">Selecciona el perfil de acceso para iniciar sesión.</p>
      {mode === "vulnerable" ? (
        <p className="hint lab-hint">
          Perfil <b>Clásico</b>: validación en base de datos con consulta concatenada
          (documentación técnica del curso).
        </p>
      ) : (
        <p className="hint lab-hint">
          Perfil <b>Protegido</b>: consultas parametrizadas. El bypass con payloads SQL
          solo aplica en <b>Clásico</b>.
        </p>
      )}

      <form className="login-form" onSubmit={submit}>
        <div className="mode-switch">
          <button
            type="button"
            className={mode === "vulnerable" ? "active" : ""}
            onClick={() => setMode("vulnerable")}
          >
            Clásico
          </button>
          <button
            type="button"
            className={mode === "secure" ? "active" : ""}
            onClick={() => setMode("secure")}
          >
            Protegido
          </button>
        </div>

        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Usuario"
          autoCorrect="off"
          spellCheck={false}
          required
        />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Contraseña"
          type="password"
          autoCorrect="off"
          spellCheck={false}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Validando..."
            : `Ingresar (${mode === "vulnerable" ? "clásico" : "protegido"})`}
        </button>

        {result ? <p className="result">{result}</p> : null}
      </form>

      {authenticated ? (
        <section className="data-panel">
          <div className="data-top">
            <h3>Datos del sistema</h3>
            <span className="hint">
              {currentTable} - {totalRows} registros
            </span>
          </div>

          <div className="table-tabs">
            {tables.map((table) => (
              <button
                key={table}
                type="button"
                className={currentTable === table ? "active" : ""}
                onClick={() => loadTable(table)}
              >
                {table}
              </button>
            ))}
          </div>

          <div className="table-wrap">
            {tableLoading ? (
              <p className="hint">Cargando datos...</p>
            ) : rows.length === 0 ? (
              <p className="hint">No hay registros disponibles.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column}>{column}</th>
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
