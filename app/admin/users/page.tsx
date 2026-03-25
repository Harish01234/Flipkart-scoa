import PaginationList from "@/app/components/Pagination";

export default function UsersPage() {
  return (
    <div className="bg-primary">
      <PaginationList api="/api/users" />
    </div>
  );
}