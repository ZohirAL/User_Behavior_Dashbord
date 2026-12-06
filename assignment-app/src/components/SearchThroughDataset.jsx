import UseFetch from "../hooks/UseFetch";
import ResultTable from "./ResultTable";
import SearchMenu from "./SearchMenu";
import { useEffect, useState } from "react";
import StatCards from "./StatCards";

const fieldsMap = {
  model: "Device Model",
  "operating system": "Operating System",
  gender: "Gender",
  "behavior class": "User Behavior Class",
};

export default function SerachThroughDataset() {
  const { data, loading, error } = UseFetch("/api/data/search");

  const [search, setSearch] = useState(() => {
    const saved = sessionStorage.getItem("search");
    return saved
      ? JSON.parse(saved)
      : { field: "model", keyword: "", searched: false };
  });

  useEffect(() => {
    sessionStorage.setItem("search", JSON.stringify(search));
  }, [search]);

  function handleSearch(field, keyword) {
    setSearch({ field, keyword, searched: true });
  }

  if (loading || !data) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  const keyword = search.keyword.trim().toLocaleLowerCase();
  const filteredRows = data.filter((row) => {
    if (!search.searched) return false;
    if (keyword === "") return true;
    const value = String(row[fieldsMap[search.field]]).toLocaleLowerCase();

    // Exact match for gender because "female" contains "male"

    if (search.field === "gender") {
      return value === keyword;
    }
    return value.includes(keyword);
  });

  return (
    <div className="container py-3">
      <SearchMenu onSearch={handleSearch} initialSearch={search} />
      <p>
        {filteredRows.length === 0
          ? "No Records To Display"
          : `Displaying ${filteredRows.length} Records`}
      </p>
      <StatCards rows={filteredRows} />
      <ResultTable rows={filteredRows} />
    </div>
  );
}
