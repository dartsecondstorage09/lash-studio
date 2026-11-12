import { useEffect, useState } from "react";
import Papa from "papaparse";
const POSTS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQgjem-ZnOKn_JrefzfPMW92Yw27l0OBQcMCIvv83cRO8JX3K9WaaL4Kq7Ot3oHC0hjoimRyaKPB6n6/pub?gid=2029422137&single=true&output=csv";

function extractInstagramUrl(raw) {
  if (!raw) return null;
  const match = raw.match(
    /https:\/\/www\.instagram\.com\/(?:p|reel)\/[^\s"'<>]+/,
  );
  return match ? match[0] : null;
}
export function useInstagramPostsFromSheet(limit = 3) {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch(POSTS_CSV_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load Instagram posts");
        }

        return res.text();
      })
      .then((csv) => {
        const { data, errors } = Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
        });

        if (errors.length > 0) {
          throw new Error("Could not read Instagram posts");
        }
        const cleaned = data
          .map((row) => ({
            index: row.index?.trim(),
            url: extractInstagramUrl(row.url?.trim()),
            caption: row.caption?.trim().toUpperCase() !== "FALSE",
          }))
          .filter((row) => row.url) // drop rows with a blank or invalid link
          .sort((a, b) => Number(a.index) - Number(b.index))
          .slice(0, limit);
        setPosts(cleaned);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [limit]);

  return { posts, status };
}
