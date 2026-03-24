import PaginationList from "@/app/components/Pagination";

export default function UsersPage() {
  return (
    <div>
      <PaginationList api="/api/users" />
    </div>
  );
}