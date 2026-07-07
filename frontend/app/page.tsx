"use client";

import { useState } from "react";
import Papa from "papaparse";
import axios from "axios";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<any[]>([]);
  const [crmData, setCrmData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const [summary, setSummary] = useState({
    totalRecords: 0,
    imported: 0,
    skipped: 0,
  });

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setCrmData([]);
    setSuccess("");
    setSummary({
      totalRecords: 0,
      imported: 0,
      skipped: 0,
    });

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setRows(results.data as any[]);
      },
    });
  };

  const handleImport = async () => {
    if (!file) {
      alert("Please select a CSV file.");
      return;
    }

    try {
      setLoading(true);
      setSuccess("");

      const formData = new FormData();
      formData.append("csv", file);

      const response = await axios.post(
        "https://ai-csv-importer-vz0x.onrender.com/api/upload",
        formData,
      );

      console.log(response.data);
      setCrmData(response.data.crmData);

      setSummary({
        totalRecords: response.data.totalRecords ?? 0,
        imported: response.data.imported ?? 0,
        skipped: response.data.skipped ?? 0,
      });

      setSuccess("CSV imported successfully!");
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || "Import failed.");
      } else {
        alert("Unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#111827",
          }}
        >
          AI CSV Importer
        </h1>

        {/* Custom Blue Choose File Button */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <input
            type="file"
            id="csv-file-upload"
            accept=".csv"
            style={{ display: "none" }}
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (!selected) return;
              if (!selected.name.toLowerCase().endsWith(".csv")) {
                alert("Only CSV files are allowed.");
                return;
              }
              handleFile(selected);
            }}
          />
          <label
            htmlFor="csv-file-upload"
            style={{
              display: "inline-block",
              background: "#2563eb",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "500",
              transition: "background 0.2s ease",
              boxShadow: "0 2px 4px rgba(37, 99, 235, 0.2)",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#1d4ed8")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#2563eb")}
          >
            📁 Choose File
          </label>
        </div>

        {file && (
          <p style={{ marginTop: "15px", color: "#111827" }}>
            <b>Selected File:</b> {file.name}
          </p>
        )}

        {success && (
          <div
            style={{ marginTop: "15px", color: "#16a34a", fontWeight: "bold" }}
          >
            ✅ {success}
          </div>
        )}

        {rows.length > 0 && (
          <>
            <h2 style={{ marginTop: "30px", color: "#111827" }}>CSV Preview</h2>

            <div style={{ overflowX: "auto", marginTop: "15px" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr>
                    {Object.keys(rows[0]).map((key) => (
                      <th
                        key={key}
                        style={{
                          background: "#2563eb",
                          color: "#fff",
                          padding: "10px",
                          border: "1px solid #ddd",
                        }}
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.map((row, index) => (
                    <tr key={index}>
                      {Object.values(row).map((value: any, i) => (
                        <td
                          key={i}
                          style={{
                            border: "1px solid #ddd",
                            padding: "10px",
                            color: "#111827",
                          }}
                        >
                          {String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              onClick={handleImport}
              disabled={loading}
              style={{
                marginTop: "20px",
                background: "#2563eb",
                color: "#fff",
                padding: "12px 25px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              {loading ? "⏳ Processing CSV with AI..." : "Confirm Import"}
            </button>
          </>
        )}

        {crmData.length > 0 && (
          <>
            {/* New Beautiful Visual Import Summary Row */}
            <div
              style={{
                marginTop: "35px",
                padding: "20px",
                background: "#f4fbf7",
                border: "1px solid #e2ece7",
                borderRadius: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "#14532d",
                  marginBottom: "20px",
                }}
              >
                <span style={{ fontSize: "20px" }}>📊</span>
                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>
                  Import Summary
                </h2>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {/* Total Records Card */}
                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    borderBottom: "4px solid #3b82f6",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      background: "#eff6ff",
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      color: "#2563eb",
                    }}
                  >
                    📄
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        color: "#2563eb",
                        lineHeight: "1",
                      }}
                    >
                      {summary.totalRecords}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#4b5563",
                        marginTop: "6px",
                        fontWeight: "500",
                      }}
                    >
                      Total Records
                    </span>
                  </div>
                </div>

                {/* Imported Successfully Card */}
                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    borderBottom: "4px solid #16a34a",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      background: "#f0fdf4",
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      color: "#16a34a",
                    }}
                  >
                    ✓
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        color: "#16a34a",
                        lineHeight: "1",
                      }}
                    >
                      {summary.imported}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#4b5563",
                        marginTop: "6px",
                        fontWeight: "500",
                      }}
                    >
                      Imported Successfully
                    </span>
                  </div>
                </div>

                {/* Skipped Records Card */}
                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    borderBottom: "4px solid #ef4444",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      background: "#fef2f2",
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      color: "#ef4444",
                    }}
                  >
                    ✕
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        color: "#ef4444",
                        lineHeight: "1",
                      }}
                    >
                      {summary.skipped}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#4b5563",
                        marginTop: "6px",
                        fontWeight: "500",
                      }}
                    >
                      Skipped Records
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <h2
              style={{
                marginTop: "35px",
                color: "#111827",
              }}
            >
              CRM Records
            </h2>

            <div
              style={{
                overflowX: "auto",
                marginTop: "15px",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        background: "#16a34a",
                        color: "#fff",
                        padding: "10px",
                        border: "1px solid #ddd",
                      }}
                    >
                      Name
                    </th>
                    <th
                      style={{
                        background: "#16a34a",
                        color: "#fff",
                        padding: "10px",
                        border: "1px solid #ddd",
                      }}
                    >
                      Email
                    </th>
                    <th
                      style={{
                        background: "#16a34a",
                        color: "#fff",
                        padding: "10px",
                        border: "1px solid #ddd",
                      }}
                    >
                      Mobile
                    </th>
                    <th
                      style={{
                        background: "#16a34a",
                        color: "#fff",
                        padding: "10px",
                        border: "1px solid #ddd",
                      }}
                    >
                      City
                    </th>
                    <th
                      style={{
                        background: "#16a34a",
                        color: "#fff",
                        padding: "10px",
                        border: "1px solid #ddd",
                      }}
                    >
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {crmData.map((row, index) => (
                    <tr key={index}>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: "10px",
                          color: "#111827",
                        }}
                      >
                        {row.name}
                      </td>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: "10px",
                          color: "#111827",
                        }}
                      >
                        {row.email}
                      </td>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: "10px",
                          color: "#111827",
                        }}
                      >
                        {row.mobile_without_country_code}
                      </td>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: "10px",
                          color: "#111827",
                        }}
                      >
                        {row.city}
                      </td>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: "10px",
                          color: "#111827",
                        }}
                      >
                        {row.crm_status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
