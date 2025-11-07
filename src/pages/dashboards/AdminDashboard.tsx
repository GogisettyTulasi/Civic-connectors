import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Shield, Database, Settings } from "lucide-react";
import { AuthResult } from "@/utils/mockAuth";

interface AdminDashboardProps {
  user: AuthResult;
}

const AdminDashboard = ({ user }: AdminDashboardProps) => {
  const stats = [
    { label: "Total Users", value: "1,234", icon: Users, color: "text-primary" },
    { label: "Active Issues", value: "87", icon: Shield, color: "text-accent" },
    { label: "Total Reports", value: "3,456", icon: Database, color: "text-primary" },
    { label: "System Health", value: "98%", icon: Settings, color: "text-accent" },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-muted/30 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.fullName}</p>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary">
            Administrator
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Platform Operations */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Operations</CardTitle>
              <CardDescription>Oversee and manage platform operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">System Status</h4>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Database</span>
                  <Badge variant="outline" className="bg-success/10 text-success">Operational</Badge>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Authentication</span>
                  <Badge variant="outline" className="bg-success/10 text-success">Operational</Badge>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Storage</span>
                  <Badge variant="outline" className="bg-success/10 text-success">Operational</Badge>
                </div>
              </div>
              <Button className="w-full">View Detailed Logs</Button>
            </CardContent>
          </Card>

          {/* User Management */}
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Manage roles and user access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Role Distribution</h4>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Citizens</span>
                  <span className="text-sm font-medium">1,021</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Politicians</span>
                  <span className="text-sm font-medium">156</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Moderators</span>
                  <span className="text-sm font-medium">52</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Admins</span>
                  <span className="text-sm font-medium">5</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">Manage Users</Button>
            </CardContent>
          </Card>

          {/* Data Integrity */}
          <Card>
            <CardHeader>
              <CardTitle>Data Integrity</CardTitle>
              <CardDescription>Monitor and ensure data quality</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Last Backup</span>
                  <span className="text-sm font-medium">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Data Quality Score</span>
                  <span className="text-sm font-medium">97.5%</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Integrity Checks</span>
                  <Badge variant="outline" className="bg-success/10 text-success">Passed</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full">Run Integrity Check</Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Admin Actions</CardTitle>
              <CardDescription>Latest administrative activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium">User role updated</p>
                  <p className="text-muted-foreground">john.doe@example.com → Moderator</p>
                  <p className="text-xs text-muted-foreground mt-1">30 minutes ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">System backup completed</p>
                  <p className="text-muted-foreground">All data backed up successfully</p>
                  <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">New user registered</p>
                  <p className="text-muted-foreground">jane.smith@example.com</p>
                  <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">View All Activity</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
