import { NavLink, useNavigate } from "react-router-dom";
import { HomeIcon, ClipboardDocumentListIcon, ChartBarIcon, ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
    const linkClasses = "flex items-center space-x-2 p-3 rounded-lg hover:bg-indigo-100";
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="w-64 bg-white shadow-lg h-screen flex flex-col p-6">
            <h1 className="text-2xl font-bold mb-8 text-indigo-600">ContextSwitch</h1>
            <nav className="flex flex-col space-y-2 flex-grow">
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? `${linkClasses} bg-indigo-50 font-semibold` : linkClasses}>
                    <HomeIcon className="h-5 w-5 text-indigo-500" />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/tasks" className={({ isActive }) => isActive ? `${linkClasses} bg-indigo-50 font-semibold` : linkClasses}>
                    <ClipboardDocumentListIcon className="h-5 w-5 text-indigo-500" />
                    <span>Tasks</span>
                </NavLink>
                <NavLink to="/insights" className={({ isActive }) => isActive ? `${linkClasses} bg-indigo-50 font-semibold` : linkClasses}>
                    <ChartBarIcon className="h-5 w-5 text-indigo-500" />
                    <span>Insights</span>
                </NavLink>
            </nav>
            <button
                onClick={handleLogout}
                className="flex items-center space-x-2 p-3 rounded-lg hover:bg-red-50 text-red-600 mt-auto"
            >
                <ArrowLeftOnRectangleIcon className="h-5 w-5" />
                <span>Logout</span>
            </button>
        </div>
    );
}
