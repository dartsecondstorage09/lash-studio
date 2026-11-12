import { useEffect, useState } from "react";
import Papa from "papaparse";


function resolveImage(value) {
  const v = value?.trim();
  if (!v) return "";

  // Google Drive share link -> URL that works inside <img>
  const drive = v.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*?id=)([\w-]+)/
  );
  if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w800`;

  // Any other direct image URL
  return /^https?:\/\//i.test(v) ? v : "";
}
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQgjem-ZnOKn_JrefzfPMW92Yw27l0OBQcMCIvv83cRO8JX3K9WaaL4Kq7Ot3oHC0hjoimRyaKPB6n6/pub?gid=0&single=true&output=csv";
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
            image: resolveImage(row.image),
          }))
          .filter((row) => row.name) 
          .sort((a, b) => Number(a.index) - Number(b.index));
        setServices(cleaned);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return { services, status };
}
