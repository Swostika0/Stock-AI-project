
import { useState, useMemo, useRef, useEffect } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  screenerStocks,
  stockProfiles,
} from "../../data/mockData.js";

import { logoutUser } from "../../services/api.js";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Media", to: "/media" },
  { label: "Trading Signals", to: "/signals" },
  {
    label: "Alpha Screen",
    children: [
      { label: "Stock screener", to: "/screener" },
      { label: "Market heatmap", to: "/heatmap" },
      { label: "Sector analysis", to: "/sectors" },
      { label: "Broker analysis", to: "/brokers" },
    ],
  },
  {
    label: "Investment Calendar",
    children: [{ label: "IPO / FPO", to: "/ipo" }],
  },
  {
    label: "Alpha Charts",
    children: [
      { label: "Price prediction", to: "/prediction" },
      { label: "Stock details", to: "/stock-details" },
      { label: "Technical analysis", to: "/technical" },
      { label: "Fundamentals", to: "/fundamentals" },
    ],
  },
  {
    label: "Tools",
    children: [
      { label: "Portfolio", to: "/portfolio" },
      { label: "Watchlist", to: "/watchlist" },
      { label: "Settings", to: "/settings" },
      { label: "Admin dashboard", to: "/admin" },
    ],
  },
  { label: "Education", to: "/education" },
];

const companyNames = {
  NABIL: "Nabil Bank Limited",
  UPPER: "Upper Tamakoshi Hydropower",
  NICA: "NIC Asia Bank Limited",
  SHIVM: "Shivam Cements Limited",
  HDCL: "Himalayan Distillery Limited",
  NRIC: "Nepal Reinsurance Company",
};

export default function Topbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  const stocks = useMemo(
    () =>
      screenerStocks.map((stock) => ({
        ...stock,
        name: companyNames[stock.symbol] || stock.symbol,
        sector:
          stockProfiles[stock.symbol]?.sector || "Listed Company",
      })),
    []
  );

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return [];

    return stocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(value) ||
        stock.name.toLowerCase().includes(value) ||
        stock.sector.toLowerCase().includes(value)
    );
  }, [query, stocks]);

  useEffect(() => {
    function handleOutside(e) {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setShowResults(false);
      }
    }

    document.addEventListener("mousedown", handleOutside);

    return () =>
      document.removeEventListener("mousedown", handleOutside);
  }, []);

  const match = (to) =>
    pathname === to ||
    (to !== "/" && pathname.startsWith(to + "/"));

  const isActive = (item) =>
    item.to
      ? match(item.to)
      : item.children.some((child) => match(child.to));

  function selectStock(symbol) {
    navigate(`/stock-details/${symbol}`);
    setQuery("");
    setShowResults(false);
  }

  function onSubmit(e) {
    e.preventDefault();

    if (results.length > 0) {
      selectStock(results[0].symbol);
    }
  }

  // Logout function
  function handleLogout() {
    logoutUser();
    navigate("/login", { replace: true });
  }

  return (
    <header className="topbar">
      <nav className="nav">
        {navItems.map((item) => (
          <div key={item.label} className="nav-item">
            {item.to ? (
              <Link
                to={item.to}
                className={`nav-link ${
                  isActive(item) ? "active" : ""
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <button
                type="button"
                className={`nav-link ${
                  isActive(item) ? "active" : ""
                }`}
              >
                {item.label}
                <span className="caret">▾</span>
              </button>
            )}

            {item.children && (
              <div className="dropdown">
                {item.children.map((child) => (
                  <Link
                    key={child.to}
                    to={child.to}
                    className="dropdown-link"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="header-actions">
        <div className="global-search" ref={searchRef}>
          <form className="search" onSubmit={onSubmit}>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              placeholder="Search company or symbol"
            />

            {query && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => setQuery("")}
              >
                ×
              </button>
            )}

            <button type="submit" aria-label="Search">
              🔍
            </button>
          </form>

          {showResults && query.trim() && (
            <div className="search-results">
              <div className="search-heading">
                STOCK RESULTS ({results.length})
              </div>

              {results.length ? (
                results.map((stock) => (
                  <button
                    type="button"
                    key={stock.symbol}
                    className="search-result"
                    onClick={() => selectStock(stock.symbol)}
                  >
                    <span className="stock-symbol">
                      {stock.symbol}
                    </span>

                    <span className="stock-info">
                      <strong>{stock.name}</strong>
                      <small>{stock.sector}</small>
                    </span>

                    <span className="result-arrow">→</span>
                  </button>
                ))
              ) : (
                <div className="no-results">
                  No matching company found.
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout ↗
        </button>
      </div>

      <style>{`
        .topbar {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:16px;
          padding:14px 28px;
          background:#111827;
          border-bottom:1px solid #1f2937;
          position:relative;
          z-index:20;
        }

        .nav {
          display:flex;
          align-items:center;
          gap:6px;
          flex-wrap:wrap;
        }

        .nav-item { position:relative; }

        .nav-link {
          background:none;
          border:0;
          color:#fff;
          text-decoration:none;
          font-size:14px;
          font-weight:500;
          padding:9px 18px;
          border-radius:999px;
          display:flex;
          align-items:center;
          gap:6px;
          cursor:pointer;
        }

        .nav-link:hover {
          background:rgba(255,255,255,.08);
        }

        .nav-link.active {
          background:#00c950;
          color:#fff;
        }

        .caret { font-size:10px; }

        .dropdown {
          display:none;
          position:absolute;
          top:100%;
          left:0;
          min-width:200px;
          padding:6px;
          background:#111827;
          border:1px solid #1f2937;
          border-radius:8px;
          box-shadow:0 10px 24px rgba(0,0,0,.4);
        }

        .nav-item:hover .dropdown { display:block; }

        .dropdown-link {
          display:block;
          color:#e5e7eb;
          font-size:13px;
          padding:9px 12px;
          border-radius:6px;
          text-decoration:none;
        }

        .dropdown-link:hover {
          background:rgba(0,201,80,.15);
          color:#fff;
        }

        .header-actions {
          display:flex;
          align-items:center;
          gap:12px;
          flex-shrink:0;
        }

        .global-search {
          position:relative;
          width:340px;
          max-width:100%;
          flex-shrink:0;
        }

        .search {
          display:flex;
          align-items:center;
          gap:8px;
          background:#fff;
          border-radius:6px;
          padding:5px 6px 5px 14px;
          width:100%;
          box-sizing:border-box;
        }

        .search input {
          flex:1;
          min-width:0;
          border:0;
          outline:0;
          background:none;
          color:#111827;
          font-size:14px;
        }

        .search input::placeholder { color:#6b7280; }

        .search button {
          width:34px;
          height:34px;
          border-radius:50%;
          border:0;
          background:#3b82f6;
          font-size:14px;
          cursor:pointer;
          flex-shrink:0;
        }

        .search .clear-btn {
          background:transparent;
          color:#64748b;
          font-size:21px;
        }

        .global-search .search-results {
          position:absolute;
          top:calc(100% + 9px);
          right:0;
          width:100%;
          min-width:300px;
          max-height:380px;
          overflow-y:auto;
          background:#111827;
          border:1px solid #293548;
          border-radius:10px;
          box-shadow:0 15px 35px rgba(0,0,0,.45);
          z-index:100;
        }

        .search-heading {
          padding:13px 15px;
          color:#94a3b8;
          font-size:10px;
          font-weight:700;
          letter-spacing:1px;
          border-bottom:1px solid #263244;
        }

        .search-result {
          width:100%;
          display:flex;
          align-items:center;
          gap:11px;
          padding:13px;
          background:transparent;
          border:0;
          border-bottom:1px solid #263244;
          color:#fff;
          text-align:left;
          cursor:pointer;
        }

        .search-result:hover { background:#1b2939; }

        .stock-symbol {
          min-width:55px;
          padding:7px 5px;
          border-radius:6px;
          background:rgba(0,201,80,.12);
          color:#22d879;
          font-size:11px;
          font-weight:700;
          text-align:center;
        }

        .stock-info {
          display:flex;
          flex-direction:column;
          gap:4px;
          flex:1;
        }

        .stock-info strong { font-size:12px; }
        .stock-info small { font-size:10px; color:#94a3b8; }

        .result-arrow { color:#22c879; }

        .no-results {
          padding:22px;
          color:#94a3b8;
          text-align:center;
          font-size:12px;
        }

        .logout-btn {
          padding:10px 16px;
          border:1px solid #ef4444;
          border-radius:8px;
          background:transparent;
          color:#f87171;
          font-size:13px;
          font-weight:600;
          cursor:pointer;
          white-space:nowrap;
          transition:background .2s, color .2s;
        }

        .logout-btn:hover {
          background:#ef4444;
          color:#fff;
        }

        @media(max-width:900px) {
          .topbar {
            flex-direction:column;
            align-items:stretch;
          }

          .header-actions {
            width:100%;
          }

          .global-search {
            width:100%;
          }
        }

        @media(max-width:500px) {
          .header-actions {
            flex-wrap:wrap;
          }

          .logout-btn {
            width:100%;
          }
        }
      `}</style>
    </header>
  );
}
