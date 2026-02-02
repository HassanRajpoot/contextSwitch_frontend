import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function Layout() {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
                <TopBar />
                <div className="mt-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
