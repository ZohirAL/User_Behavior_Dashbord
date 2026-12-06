import PropTypes from "prop-types";

const columns = [
  "User ID",
  "Device Model",
  "Operating System",
  "App Usage Time (min/day)",
  "Screen On Time (hours/day)",
  "Battery Drain (mAh/day)",
  "Number of Apps Installed",
  "Data Usage (MB/day)",
  "Age",
  "Gender",
  "User Behavior Class",
];
export default function ResultTable({ rows, loading, error }) {
  if (loading) {
    return <p>Loading Records...</p>;
  }

  return (
    <div className="table-responsive">
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table className="table table-stroped">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} className="text-start">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((col) => (
                <td key={col} className="text-start">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

ResultTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
};
