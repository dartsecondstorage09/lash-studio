import { useEffect, useState } from "react";
import Papa from "papaparse";

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYSW_nwG2o4EARfb_wg3xhKR_wyaP97QWSSVg32QFxPfuGbALf25dd1fzY2NEDhMZcKof72RSTRKY4/pub?gid=0&single=true&output=csv";
export function useServicesFromSheet() {
  const [services, setServices] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load services");
        }

        return res.text();
      })
      .then((csv) => {
        const { data, errors } = Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
        });

        if (errors.length > 0) {
          throw new Error("Could not read services");
        }
        const cleaned = data
          .map((row) => ({
            index: row.index?.trim(),
            name: row.name?.trim(),
            description: row.description?.trim(),
            price: row.price?.trim(),
            duration: row.duration?.trim(),
            image: row.image?.trim(),
          }))
          .sort((a, b) => Number(a.index) - Number(b.index));
        setServices(cleaned);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return { services, status };
}
