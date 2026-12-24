import "../styles/PackageFilters.css";

function PackageFilters({
  budget,
  setBudget,
  duration,
  setDuration,
  sortBy,
  setSortBy,
  resetFilters,
  resultCount
}) {

  return (

    <div className="package-filter-container">

      <div className="package-filter-grid">

        {/* Price Filter */}

        <div className="package-filter-group">

          <label htmlFor="package-budget">
            Maximum Budget
          </label>

          <select
            id="package-budget"
            value={budget}
            onChange={(event) =>
              setBudget(event.target.value)
            }
          >

            <option value="All">All Budgets</option>

            <option value="10000">
              Under ₹10,000
            </option>

            <option value="15000">
              Up to ₹15,000
            </option>

            <option value="20000">
              Up to ₹20,000
            </option>

            <option value="25000">
              Up to ₹25,000
            </option>

          </select>

        </div>

        {/* Duration Filter */}

        <div className="package-filter-group">

          <label htmlFor="package-duration">
            Trip Duration
          </label>

          <select
            id="package-duration"
            value={duration}
            onChange={(event) =>
              setDuration(event.target.value)
            }
          >

            <option value="All">All Durations</option>

            <option value="short">
              3–4 Days
            </option>

            <option value="medium">
              5–6 Days
            </option>

            <option value="long">
              7 Days or More
            </option>

          </select>

        </div>

        {/* Sorting */}

        <div className="package-filter-group">

          <label htmlFor="package-sort">
            Sort By
          </label>

          <select
            id="package-sort"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value)
            }
          >

            <option value="default">
              Default Order
            </option>

            <option value="low-high">
              Price: Low to High
            </option>

            <option value="high-low">
              Price: High to Low
            </option>

          </select>

        </div>

        {/* Reset Button */}

        <button
          type="button"
          className="package-reset-btn"
          onClick={resetFilters}
        >
          Reset Filters
        </button>

      </div>

      <p className="package-result-count">
        {resultCount} package(s) found
      </p>

    </div>

  );

}

export default PackageFilters;