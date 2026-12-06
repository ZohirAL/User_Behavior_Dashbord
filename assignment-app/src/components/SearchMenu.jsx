import { useState } from "react";
import PropTypes from "prop-types";

export default function SearchMenu({ onSearch, initialSearch }) {
  const [field, setField] = useState(initialSearch.field);
  const [keyword, setKeyword] = useState(initialSearch.keyword);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(field, keyword);
  }

  return (
    <div className="row my-4" >
    <form className="col-5" onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="field" className="form-label">
          Select data point to filter search by
        </label>
        <select
          id="field"
          className="form-select w-50"
          value={field}
          onChange={(e) => setField(e.target.value)}
        >
          <option value="model">Model</option>
          <option value="operating system">Operating System</option>
          <option value="gender">Gender</option>
          <option value="behavior class">Behavior Class</option>
        </select>
      </div>
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        type="text"
        className="form-control mb-3"
        placeholder="Search by Keyword"
      />
      <button
        className="btn border w-100"
        onClick={() => onSearch(field, keyword)}
      >
        Search
      </button>
      </form>
    </div>
  );
}

SearchMenu.propTypes = {
  onSearch: PropTypes.func.isRequired,
  initialSearch: PropTypes.shape({
    field: PropTypes.string,
    keyword: PropTypes.string,
  }).isRequired,
};
