import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "VMP store. - Admin",
    description: "VMP-store. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
