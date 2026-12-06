// src/layouts/WorkspaceProvider.jsx
import { useEffect, useState } from "react";
import { WorkspaceContext } from "./useWorkspace";
import * as employeeService from "../services/employeeService";
import * as attendanceService from "../services/attendanceService";
import * as leaveService from "../services/leaveService";
import * as payrollService from "../services/payrollService";
import * as taskService from "../services/taskService";
import loadAllRecords from "../services/loadAllRecords";
import PageSkeleton from "../Components/common/PageSkeleton";
import SEO from "../Components/common/SEO";

const readers = {
  employees: employeeService.getAll,
  attendance: attendanceService.getAll,
  leaves: leaveService.getAll,
  payroll: payrollService.getAll,
  tasks: taskService.getAll,
  departments: employeeService.getDepartments,
  leaveTypes: leaveService.getLeaveTypes,
};

export default function WorkspaceProvider({ accountId, resources, children }) {
  const [records, setRecords] = useState({});
  const [failure, setFailure] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    const missing = resources.filter((module) => !Object.hasOwn(records, module));
    if (!missing.length) return;

    Promise.all(missing.map(async (module) => [module, await loadAllRecords(readers[module], {}, accountId)]))
      .then((entries) => {
        if (active) setRecords((current) => ({ ...current, ...Object.fromEntries(entries) }));
      })
      .catch((error) => {
        if (active) setFailure({ resources, error });
      });
    return () => { active = false; };
  }, [accountId, resources, records, attempt]);

  function commit(module, transform) {
    setRecords((current) => ({ ...current, [module]: transform(current[module]) }));
    setRevision((value) => value + 1);
  }

  if (resources.some((module) => !Object.hasOwn(records, module))) {
    const error = failure?.resources === resources ? failure.error : null;
    return <>
      <SEO title="HR workspace" description="Load your HR records and workspace." />
      {error ? <div className="panel panel-padding" role="alert">
        <p className="mb-3">Could not load this page. {error.message}</p>
        <button className="button secondary" onClick={() => { setFailure(null); setAttempt(attempt + 1); }}>Retry</button>
      </div> : <PageSkeleton />}
    </>;
  }

  return <WorkspaceContext.Provider value={{ ...records, accountId, revision, commit }}>{children}</WorkspaceContext.Provider>;
}
