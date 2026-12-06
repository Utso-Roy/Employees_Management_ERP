// src/hooks/useWorkspaceRead.js
import { useEffect, useState } from "react";
import useWorkspace from "../layouts/useWorkspace";

export default function useWorkspaceRead(read, params) {
  const { accountId, revision } = useWorkspace();
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;
    read(params, accountId)
      .then((data) => {
        if (active) setResult({ params, revision, data, error: null });
      })
      .catch((error) => {
        if (active) setResult({ params, revision, data: null, error });
      });
    return () => { active = false; };
  }, [read, params, accountId, revision]);

  return result?.params === params && result.revision === revision ? result : { data: null, error: null };
}
