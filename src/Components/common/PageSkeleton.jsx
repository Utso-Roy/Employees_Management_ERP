// src/Components/common/PageSkeleton.jsx
import { Skeleton } from "primereact/skeleton";

export default function PageSkeleton() {
  return (
    <div className="panel panel-padding space-y-4" role="status" aria-label="Loading records" aria-busy="true">
      <Skeleton width="35%" height="1.5rem" />
      {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} height="2.3rem" />)}
    </div>
  );
}
