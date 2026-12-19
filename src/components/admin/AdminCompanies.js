import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "../../context/AuthContext";

const AdminCompanies = () => {
  const {
    getAdminCompanies,
    getAdminCompany,
    createAdminCompany,
  } = useAuth();

  const [companies, setCompanies] =
    useState([]);

  const [selectedCompany, setSelectedCompany] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [detailsLoading, setDetailsLoading] =
    useState(false);

  const [creating, setCreating] =
    useState(false);

  const [error, setError] =
    useState("");

  const [detailsError, setDetailsError] =
    useState("");

  const [createError, setCreateError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [pageSize] =
    useState(20);

  const [totalItems, setTotalItems] =
    useState(0);

  const [totalPages, setTotalPages] =
    useState(1);

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [companyName, setCompanyName] =
    useState("");

  // ==================================================
  // LOAD COMPANIES
  // ==================================================

  const loadCompanies = async (
    requestedPage = page
  ) => {
    try {
      setLoading(true);
      setError("");

      const response =
        await getAdminCompanies({
          page: requestedPage,
          pageSize,
        });

      const items =
        Array.isArray(response)
          ? response
          : response?.items || [];

      setCompanies(items);

      setTotalItems(
        Number(
          response?.totalItems ??
            items.length
        )
      );

      setTotalPages(
        Number(
          response?.totalPages ?? 1
        )
      );
    } catch (err) {
      setCompanies([]);
      setTotalItems(0);
      setTotalPages(1);

      setError(
        err?.message ||
          "Failed to load companies."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCompanies(page);
  }, [page]);

  // ==================================================
  // SEARCH
  // ==================================================

  const filteredCompanies =
    useMemo(() => {
      const value =
        search
          .trim()
          .toLowerCase();

      if (!value) {
        return companies;
      }

      return companies.filter(
        (company) =>
          String(
            company?.name || ""
          )
            .toLowerCase()
            .includes(value) ||
          String(
            company?.id || ""
          )
            .toLowerCase()
            .includes(value)
      );
    }, [companies, search]);

  // ==================================================
  // COMPANY DETAILS
  // ==================================================

  const handleViewDetails = async (
    id
  ) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");
      setSelectedCompany(null);

      const data =
        await getAdminCompany(id);

      setSelectedCompany(data);
    } catch (err) {
      setDetailsError(
        err?.message ||
          "Failed to load company details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // ==================================================
  // CLOSE DETAILS
  // ==================================================

  const closeDetails = () => {
    setSelectedCompany(null);
    setDetailsError("");
  };

  // ==================================================
  // CREATE COMPANY
  // ==================================================

  const openCreateModal = () => {
    setCompanyName("");
    setCreateError("");
    setShowCreateModal(true);
  };

  const closeCreateModal = () => {
    if (creating) {
      return;
    }

    setShowCreateModal(false);
    setCompanyName("");
    setCreateError("");
  };

  const handleCreateCompany = async (
    event
  ) => {
    event.preventDefault();

    const trimmedName =
      companyName.trim();

    if (!trimmedName) {
      setCreateError(
        "Company name is required."
      );
      return;
    }

    if (trimmedName.length > 255) {
      setCreateError(
        "Company name must be 255 characters or less."
      );
      return;
    }

    try {
      setCreating(true);
      setCreateError("");

      await createAdminCompany(
        trimmedName
      );

      setShowCreateModal(false);
      setCompanyName("");

      await loadCompanies(page);
    } catch (err) {
      setCreateError(
        err?.message ||
          "Failed to create company."
      );
    } finally {
      setCreating(false);
    }
  };

  // ==================================================
  // PAGINATION
  // ==================================================

  const handlePrevious = () => {
    if (page > 1) {
      setPage(
        (current) =>
          current - 1
      );
    }
  };

  const handleNext = () => {
    if (
      page < totalPages
    ) {
      setPage(
        (current) =>
          current + 1
      );
    }
  };

  // ==================================================
  // FORMAT DATE
  // ==================================================

  const formatDate = (
    value
  ) => {
    if (!value) {
      return "—";
    }

    const date =
      new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "—";
    }

    return date.toLocaleString(
      "en-GB",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // ==================================================
  // UI
  // ==================================================

  return (
    <div
      style={{
        padding: "30px",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          gap: "20px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Companies
          </h1>

          <p
            style={{
              margin:
                "6px 0 0",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Manage and view
            company information.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <button
            type="button"
            onClick={openCreateModal}
            disabled={creating}
            style={{
              border:
                "1px solid #111827",
              background:
                "#111827",
              color: "#ffffff",
              borderRadius: "8px",
              padding:
                "10px 16px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: creating
                ? "not-allowed"
                : "pointer",
              opacity: creating
                ? 0.6
                : 1,
            }}
          >
            Add Company
          </button>

          <button
            type="button"
            onClick={() =>
              loadCompanies(page)
            }
            disabled={loading}
            style={{
              border: "1px solid #d1d5db",
              background: "#ffffff",
              color: "#374151",
              borderRadius: "8px",
              padding:
                "10px 16px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: loading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {loading
              ? "Refreshing..."
              : "Refresh"}
          </button>
        </div>
      </div>

      {/* SEARCH */}

      <div
        style={{
          marginBottom: "18px",
        }}
      >
        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(
              event.target.value
            )
          }
          placeholder="Search by company name or ID..."
          style={{
            width: "100%",
            maxWidth: "420px",
            boxSizing:
              "border-box",
            border:
              "1px solid #d1d5db",
            borderRadius: "8px",
            padding:
              "11px 13px",
            outline: "none",
            fontSize: "14px",
          }}
        />
      </div>

      {/* ERROR */}

      {error && (
        <div
          style={{
            marginBottom: "18px",
            padding: "12px 14px",
            borderRadius: "8px",
            background:
              "#fef2f2",
            border:
              "1px solid #fecaca",
            color: "#b91c1c",
            fontSize: "14px",
          }}
        >
          {error}
        </div>
      )}

      {/* TABLE */}

      <div
        style={{
          background:
            "#ffffff",
          border:
            "1px solid #e5e7eb",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding:
              "18px 20px",
            borderBottom:
              "1px solid #e5e7eb",
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#111827",
            }}
          >
            Companies
          </div>

          <div
            style={{
              fontSize: "13px",
              color: "#6b7280",
            }}
          >
            {totalItems} total
          </div>
        </div>

        {loading ? (
          <div
            style={{
              padding: "50px",
              textAlign:
                "center",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Loading companies...
          </div>
        ) : filteredCompanies.length ===
          0 ? (
          <div
            style={{
              padding: "50px",
              textAlign:
                "center",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            No companies found.
          </div>
        ) : (
          <div
            style={{
              overflowX:
                "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse:
                  "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background:
                      "#f9fafb",
                  }}
                >
                  <th
                    style={{
                      textAlign:
                        "left",
                      padding:
                        "13px 20px",
                      fontSize:
                        "12px",
                      fontWeight:
                        600,
                      color:
                        "#6b7280",
                    }}
                  >
                    Company
                  </th>

                  <th
                    style={{
                      textAlign:
                        "left",
                      padding:
                        "13px 20px",
                      fontSize:
                        "12px",
                      fontWeight:
                        600,
                      color:
                        "#6b7280",
                    }}
                  >
                    ID
                  </th>

                  <th
                    style={{
                      textAlign:
                        "left",
                      padding:
                        "13px 20px",
                      fontSize:
                        "12px",
                      fontWeight:
                        600,
                      color:
                        "#6b7280",
                    }}
                  >
                    Created
                  </th>

                  <th
                    style={{
                      textAlign:
                        "right",
                      padding:
                        "13px 20px",
                      fontSize:
                        "12px",
                      fontWeight:
                        600,
                      color:
                        "#6b7280",
                    }}
                  >
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredCompanies.map(
                  (company) => (
                    <tr
                      key={
                        company.id
                      }
                      style={{
                        borderTop:
                          "1px solid #f3f4f6",
                      }}
                    >
                      <td
                        style={{
                          padding:
                            "15px 20px",
                          fontSize:
                            "14px",
                          fontWeight:
                            600,
                          color:
                            "#111827",
                        }}
                      >
                        {company.name ||
                          "—"}
                      </td>

                      <td
                        style={{
                          padding:
                            "15px 20px",
                          fontSize:
                            "12px",
                          color:
                            "#6b7280",
                          fontFamily:
                            "monospace",
                        }}
                      >
                        {company.id ||
                          "—"}
                      </td>

                      <td
                        style={{
                          padding:
                            "15px 20px",
                          fontSize:
                            "13px",
                          color:
                            "#6b7280",
                        }}
                      >
                        {formatDate(
                          company.createdAt
                        )}
                      </td>

                      <td
                        style={{
                          padding:
                            "15px 20px",
                          textAlign:
                            "right",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            handleViewDetails(
                              company.id
                            )
                          }
                          style={{
                            border:
                              "1px solid #d1d5db",
                            background:
                              "#ffffff",
                            color:
                              "#374151",
                            borderRadius:
                              "7px",
                            padding:
                              "8px 12px",
                            fontSize:
                              "13px",
                            fontWeight:
                              600,
                            cursor:
                              "pointer",
                          }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* PAGINATION */}

      {!loading &&
        totalPages > 1 && (
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              marginTop: "18px",
            }}
          >
            <span
              style={{
                fontSize:
                  "13px",
                color:
                  "#6b7280",
              }}
            >
              Page {page} of{" "}
              {totalPages}
            </span>

            <div
              style={{
                display: "flex",
                gap: "8px",
              }}
            >
              <button
                type="button"
                onClick={
                  handlePrevious
                }
                disabled={
                  page === 1
                }
                style={{
                  border:
                    "1px solid #d1d5db",
                  background:
                    "#ffffff",
                  color:
                    "#374151",
                  borderRadius:
                    "7px",
                  padding:
                    "8px 13px",
                  cursor:
                    page === 1
                      ? "not-allowed"
                      : "pointer",
                  opacity:
                    page === 1
                      ? 0.5
                      : 1,
                }}
              >
                Previous
              </button>

              <button
                type="button"
                onClick={
                  handleNext
                }
                disabled={
                  page ===
                  totalPages
                }
                style={{
                  border:
                    "1px solid #d1d5db",
                  background:
                    "#ffffff",
                  color:
                    "#374151",
                  borderRadius:
                    "7px",
                  padding:
                    "8px 13px",
                  cursor:
                    page ===
                    totalPages
                      ? "not-allowed"
                      : "pointer",
                  opacity:
                    page ===
                    totalPages
                      ? 0.5
                      : 1,
                }}
              >
                Next
              </button>
            </div>
          </div>
        )}

      {/* CREATE COMPANY MODAL */}

      {showCreateModal && (
        <div
          style={{
            position:
              "fixed",
            inset: 0,
            background:
              "rgba(0, 0, 0, 0.45)",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            padding: "20px",
            zIndex: 1100,
          }}
          onClick={
            closeCreateModal
          }
        >
          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            style={{
              width: "100%",
              maxWidth: "460px",
              background:
                "#ffffff",
              borderRadius:
                "14px",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.2)",
              overflow:
                "hidden",
            }}
          >
            <div
              style={{
                padding:
                  "18px 20px",
                borderBottom:
                  "1px solid #e5e7eb",
                display:
                  "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize:
                    "18px",
                  color:
                    "#111827",
                }}
              >
                Add Company
              </h2>

              <button
                type="button"
                onClick={
                  closeCreateModal
                }
                disabled={
                  creating
                }
                style={{
                  border:
                    "none",
                  background:
                    "transparent",
                  fontSize:
                    "22px",
                  color:
                    "#6b7280",
                  cursor:
                    creating
                      ? "not-allowed"
                      : "pointer",
                }}
              >
                ×
              </button>
            </div>

            <form
              onSubmit={
                handleCreateCompany
              }
            >
              <div
                style={{
                  padding:
                    "22px 20px",
                }}
              >
                <label
                  htmlFor="company-name"
                  style={{
                    display:
                      "block",
                    marginBottom:
                      "7px",
                    fontSize:
                      "13px",
                    fontWeight:
                      600,
                    color:
                      "#374151",
                  }}
                >
                  Company Name
                </label>

                <input
                  id="company-name"
                  type="text"
                  value={
                    companyName
                  }
                  onChange={(
                    event
                  ) =>
                    setCompanyName(
                      event.target
                        .value
                    )
                  }
                  placeholder="Enter company name"
                  autoFocus
                  disabled={
                    creating
                  }
                  maxLength={255}
                  style={{
                    width:
                      "100%",
                    boxSizing:
                      "border-box",
                    border:
                      "1px solid #d1d5db",
                    borderRadius:
                      "8px",
                    padding:
                      "11px 13px",
                    outline:
                      "none",
                    fontSize:
                      "14px",
                    color:
                      "#111827",
                  }}
                />

                <div
                  style={{
                    marginTop:
                      "6px",
                    fontSize:
                      "12px",
                    color:
                      "#9ca3af",
                  }}
                >
                  Maximum 255
                  characters.
                </div>

                {createError && (
                  <div
                    style={{
                      marginTop:
                        "14px",
                      padding:
                        "10px 12px",
                      borderRadius:
                        "8px",
                      background:
                        "#fef2f2",
                      border:
                        "1px solid #fecaca",
                      color:
                        "#b91c1c",
                      fontSize:
                        "13px",
                    }}
                  >
                    {
                      createError
                    }
                  </div>
                )}
              </div>

              <div
                style={{
                  padding:
                    "15px 20px",
                  borderTop:
                    "1px solid #e5e7eb",
                  display:
                    "flex",
                  justifyContent:
                    "flex-end",
                  gap: "8px",
                }}
              >
                <button
                  type="button"
                  onClick={
                    closeCreateModal
                  }
                  disabled={
                    creating
                  }
                  style={{
                    border:
                      "1px solid #d1d5db",
                    background:
                      "#ffffff",
                    color:
                      "#374151",
                    borderRadius:
                      "8px",
                    padding:
                      "9px 15px",
                    fontSize:
                      "14px",
                    fontWeight:
                      600,
                    cursor:
                      creating
                        ? "not-allowed"
                        : "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    creating
                  }
                  style={{
                    border:
                      "1px solid #111827",
                    background:
                      "#111827",
                    color:
                      "#ffffff",
                    borderRadius:
                      "8px",
                    padding:
                      "9px 15px",
                    fontSize:
                      "14px",
                    fontWeight:
                      600,
                    cursor:
                      creating
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      creating
                        ? 0.6
                        : 1,
                  }}
                >
                  {creating
                    ? "Creating..."
                    : "Create Company"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAILS MODAL */}

      {(selectedCompany ||
        detailsLoading ||
        detailsError) && (
        <div
          style={{
            position:
              "fixed",
            inset: 0,
            background:
              "rgba(0, 0, 0, 0.45)",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            padding: "20px",
            zIndex: 1000,
          }}
          onClick={
            closeDetails
          }
        >
          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            style={{
              width: "100%",
              maxWidth: "520px",
              background:
                "#ffffff",
              borderRadius:
                "14px",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.2)",
              overflow:
                "hidden",
            }}
          >
            <div
              style={{
                padding:
                  "18px 20px",
                borderBottom:
                  "1px solid #e5e7eb",
                display:
                  "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize:
                    "18px",
                  color:
                    "#111827",
                }}
              >
                Company Details
              </h2>

              <button
                type="button"
                onClick={
                  closeDetails
                }
                style={{
                  border:
                    "none",
                  background:
                    "transparent",
                  fontSize:
                    "22px",
                  color:
                    "#6b7280",
                  cursor:
                    "pointer",
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                padding:
                  "22px 20px",
              }}
            >
              {detailsLoading ? (
                <div
                  style={{
                    textAlign:
                      "center",
                    padding:
                      "30px 0",
                    color:
                      "#6b7280",
                  }}
                >
                  Loading company
                  details...
                </div>
              ) : detailsError ? (
                <div
                  style={{
                    padding:
                      "12px 14px",
                    borderRadius:
                      "8px",
                    background:
                      "#fef2f2",
                    border:
                      "1px solid #fecaca",
                    color:
                      "#b91c1c",
                    fontSize:
                      "14px",
                  }}
                >
                  {detailsError}
                </div>
              ) : selectedCompany ? (
                <div
                  style={{
                    display:
                      "flex",
                    flexDirection:
                      "column",
                    gap: "16px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize:
                          "12px",
                        color:
                          "#6b7280",
                        marginBottom:
                          "5px",
                      }}
                    >
                      Company Name
                    </div>

                    <div
                      style={{
                        fontSize:
                          "16px",
                        fontWeight:
                          600,
                        color:
                          "#111827",
                      }}
                    >
                      {selectedCompany.name ||
                        "—"}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize:
                          "12px",
                        color:
                          "#6b7280",
                        marginBottom:
                          "5px",
                      }}
                    >
                      Company ID
                    </div>

                    <div
                      style={{
                        fontSize:
                          "13px",
                        color:
                          "#374151",
                        fontFamily:
                          "monospace",
                        wordBreak:
                          "break-all",
                      }}
                    >
                      {selectedCompany.id ||
                        "—"}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize:
                          "12px",
                        color:
                          "#6b7280",
                        marginBottom:
                          "5px",
                      }}
                    >
                      Created
                    </div>

                    <div
                      style={{
                        fontSize:
                          "14px",
                        color:
                          "#374151",
                      }}
                    >
                      {formatDate(
                        selectedCompany.createdAt
                      )}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize:
                          "12px",
                        color:
                          "#6b7280",
                        marginBottom:
                          "5px",
                      }}
                    >
                      Updated
                    </div>

                    <div
                      style={{
                        fontSize:
                          "14px",
                        color:
                          "#374151",
                      }}
                    >
                      {formatDate(
                        selectedCompany.updatedAt
                      )}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div
              style={{
                padding:
                  "15px 20px",
                borderTop:
                  "1px solid #e5e7eb",
                display:
                  "flex",
                justifyContent:
                  "flex-end",
              }}
            >
              <button
                type="button"
                onClick={
                  closeDetails
                }
                style={{
                  border:
                    "1px solid #d1d5db",
                  background:
                    "#ffffff",
                  color:
                    "#374151",
                  borderRadius:
                    "8px",
                  padding:
                    "9px 15px",
                  fontSize:
                    "14px",
                  fontWeight:
                    600,
                  cursor:
                    "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCompanies;