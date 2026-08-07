import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "VMP store. - Store Dashboard",
    description: "VMP store. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
