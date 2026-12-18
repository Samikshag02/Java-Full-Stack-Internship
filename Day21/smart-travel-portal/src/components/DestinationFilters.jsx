import "../styles/DestinationFilters.css";

function DestinationFilters({
  search,
  setSearch,
  category,
  setCategory,
  budget,
  setBudget,
  resultCount,
  resetFilters
}) {

  return (

    <div className="destination-filters">

      <div className="filter-grid">

        {/* Search Input */}

        <div className="filter-group">

          <label htmlFor="destination-search">
            Search Destination
          </label>

          <input
            id="destination-search"
            type="search"
            placeholder="Search by name or location..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

        {/* Category Filter */}

        <div className="filter-group">

          <label htmlFor="category">
            Category
          </label>

          <select
            id="category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >

            <option value="All">All Categories</option>

            <option value="Beach">Beach</option>

            <option value="Mountains">Mountains</option>

            <option value="Heritage">Heritage</option>

            <option value="Nature">Nature</option>

          </select>

        </div>

        {/* Budget Filter */}

        <div className="filter-group">

          <label htmlFor="budget">
            Maximum Budget
          </label>

          <select
            id="budget"
            value={budget}
            onChange={(event) =>
              setBudget(event.target.value)
            }
          >

            <option value="All">All Budgets</option>

            <option value="10000">Under ₹10,000</option>

            <option value="15000">Under ₹15,000</option>

            <option value="20000">Under ₹20,000</option>

            <option value="25000">Under ₹25,000</option>

          </select>

        </div>

        {/* Reset Button */}

        <button
          type="button"
          className="reset-filter-btn"
          onClick={resetFilters}
        >

          Reset Filters

        </button>

      </div>

      <p className="filter-results" aria-live="polite">

        {resultCount} destination(s) found

      </p>

    </div>

  );
}

export default DestinationFilters;