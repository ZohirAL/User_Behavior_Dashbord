import PropTypes from "prop-types";

export default function ResultTable({ rows }) {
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
    "User Behavior Class"
  ];

  return (
    <table className="table table-striped table--results">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row["User ID"]}>
            {columns.map((col) => (
              <td key={col}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

ResultTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
};
