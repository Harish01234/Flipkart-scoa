import AdminSideBar from "../components/admin/AdminSideBar";

 

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="flex min-h-dvh">
        <AdminSideBar hasNavbar={false} />
        <div className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

