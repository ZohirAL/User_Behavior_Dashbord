import PropTypes from "prop-types";

export default function StatCard({ title, average, median, unit }) {
  return (
    <div className="card p-3 h-100 text center">
      <h2 className="h5">{title}</h2>
      <p>
        Average- {average.toLocaleString("en-US")} {unit}
      </p>
      <p className="mb-0">
        Median- {median.toLocaleString("en-US")} {unit}
      </p>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string,
  average: PropTypes.number,
  median: PropTypes.number,
  unit: PropTypes.string,
};
