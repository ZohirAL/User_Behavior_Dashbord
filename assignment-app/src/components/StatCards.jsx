import StatCard from "./StatCard";
import PropTypes from "prop-types";
import { average, median } from "../utils/stats";

const cards = [
  { title: "App Usage Time (min/day)", key: "App Usage Time (min/day)", unit: "Minutes" },
  { title: "Screen On Time (hours/day)", key: "Screen On Time (hours/day)", unit: "Hours" },
  { title: "Number of Apps Installed", key: "Number of Apps Installed", unit: "Apps" },
  { title: "Age", key: "Age", unit: "Years Old" },
];

export default function StatCards({ rows }) {
  return (
    <div className="row my-4">
      {cards.map((card) => {
        const values = rows.map((row) => Number(row[card.key]));
        return (
          <div className="col-3" key={card.key}>
          <StatCard
            
            title={card.title}
            unit={card.unit}
            average={Math.round (average(values))}
            median={median(values)}
          />
          </div>
        );
      })}
    </div>
  );
}

StatCards.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
};