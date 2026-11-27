// getData
// ------------------------------------------------------------
// this small helper ask Django for data.
// example: getData("members") go to  http://localhost:8000/api/members/
//
// if Django is sleeping (not running) we dont crash,
// we just use the backup data from /data/backupData.js
// ------------------------------------------------------------

import backupData from "../data/backupData";

// where is Django? we read it from .env.local file.
// if nothing there, we guess it is on your own computer (localhost:8000)
export const DJANGO_URL = process.env.NEXT_PUBLIC_DJANGO_URL || "http://localhost:8000";

export async function getData(name) {
  try {
    const response = await fetch(`${DJANGO_URL}/api/${name}/`, {
      // ask Django again every 30 seconds, so new team members show up
      next: { revalidate: 30 },
      // dont wait forever. 3 seconds and we give up
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      throw new Error("Django answer with error " + response.status);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    // django not working, no problem. use backup.
    console.log(`[getData] Django not reachable for "${name}", using backup data.`);
    return backupData[name];
  }
}
