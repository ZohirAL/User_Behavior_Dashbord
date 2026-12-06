import useFetch from "../hooks/useFetch";
import ResultTable from "./ResultTable";
import SearchMenu from "./SearchMenu";
import { useEffect, useState } from "react";
import StatCards from "./StatCards";

const fieldsMap = {
  model: "Device Model",
  operatingSystem: "Operating System",
  gender: "Gender",
  behaviorclass: "User Behavior Class",
};

export default function SearchThroughDataset() {
  const { data, loading, error } = useFetch("/api/data/search");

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

  const keyword = search.keyword.trim().toLocaleLowerCase();
  const filteredRows = (data ?? []).filter((row) => {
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
      <div className="row">
        <aside className="col-md-3"></aside>
      </div>
      <SearchMenu onSearch={handleSearch} initialSearch={search} />
      {!loading && !error && (
        <>
          <p>
            {filteredRows.length === 0
              ? "No Records To Display"
              : `Displaying ${filteredRows.length} records`}
          </p>
          <StatCards rows={filteredRows} />
        </>
      )}
      <ResultTable rows={filteredRows} loading={loading} error={error} />
    </div>
  );
}
