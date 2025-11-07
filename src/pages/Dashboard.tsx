import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "@/utils/mockAuth";
import AdminDashboard from "./dashboards/AdminDashboard";
import CitizenDashboard from "./dashboards/CitizenDashboard";
import PoliticianDashboard from "./dashboards/PoliticianDashboard";
import ModeratorDashboard from "./dashboards/ModeratorDashboard";

const Dashboard = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  useEffect(() => {
    if (!currentUser) {
      navigate("/signin");
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return null;
  }

  // Render appropriate dashboard based on user role
  switch (currentUser.role) {
    case "admin":
      return <AdminDashboard user={currentUser} />;
    case "citizen":
      return <CitizenDashboard user={currentUser} />;
    case "politician":
      return <PoliticianDashboard user={currentUser} />;
    case "moderator":
      return <ModeratorDashboard user={currentUser} />;
    default:
      return null;
  }
};

export default Dashboard;
