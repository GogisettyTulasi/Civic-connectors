import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Flag, CheckCircle2, XCircle } from "lucide-react";
import { AuthResult } from "@/utils/mockAuth";
import { useToast } from "@/hooks/use-toast";

interface ModeratorDashboardProps {
  user: AuthResult;
}

const ModeratorDashboard = ({ user }: ModeratorDashboardProps) => {
  const { toast } = useToast();

  const handleApprove = (id: number, type: string) => {
    toast({
      title: "Content approved",
      description: `The ${type} has been approved and published.`,
    });
  };

  const handleFlag = (id: number, type: string) => {
    toast({
      title: "Content flagged",
      description: `The ${type} has been flagged for review.`,
      variant: "destructive",
    });
  };

  const pendingContent = [
    { id: 1, type: "Issue", title: "Park vandalism reported", author: "John Doe", date: "1 hour ago" },
    { id: 2, type: "Feedback", title: "Concerns about new traffic rules", author: "Jane Smith", date: "2 hours ago" },
    { id: 3, type: "Comment", title: "Response to recycling initiative", author: "Bob Wilson", date: "3 hours ago" },
  ];

  const flaggedContent = [
    { id: 4, type: "Comment", title: "Inappropriate language in response", author: "Mike Johnson", flaggedBy: "System", date: "5 hours ago" },
    { id: 5, type: "Issue", title: "Duplicate report flagged", author: "Sarah Davis", flaggedBy: "Admin", date: "1 day ago" },
  ];

  const recentActions = [
    { id: 1, action: "Approved", content: "Feedback on education policy", time: "10 minutes ago" },
    { id: 2, action: "Flagged", content: "Spam comment removed", time: "30 minutes ago" },
    { id: 3, action: "Resolved", content: "Duplicate issue merged", time: "1 hour ago" },
  ];

  const getActionColor = (action: string) => {
    switch (action) {
      case "Approved":
        return "bg-success/10 text-success";
      case "Flagged":
        return "bg-destructive/10 text-destructive";
      case "Resolved":
        return "bg-primary/10 text-primary";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-muted/30 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Moderator Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.fullName}</p>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary">
            Moderator
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">Awaiting moderation</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Flagged Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Actions Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34</div>
              <p className="text-xs text-muted-foreground">Items processed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pending Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Pending Moderation
              </CardTitle>
              <CardDescription>Content awaiting review</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {pendingContent.map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{item.type}</Badge>
                        <span className="text-sm font-medium">{item.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">By {item.author} • {item.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleApprove(item.id, item.type.toLowerCase())}
                      >
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-destructive hover:text-destructive"
                        onClick={() => handleFlag(item.id, item.type.toLowerCase())}
                      >
                        <Flag className="h-4 w-4 mr-2" />
                        Flag
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View All Pending</Button>
            </CardContent>
          </Card>

          {/* Flagged Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="h-5 w-5 text-destructive" />
                Flagged Content
              </CardTitle>
              <CardDescription>Items requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {flaggedContent.map((item) => (
                  <div key={item.id} className="p-4 border border-destructive/20 bg-destructive/5 rounded-lg space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-destructive/10 text-destructive">{item.type}</Badge>
                        <span className="text-sm font-medium">{item.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">By {item.author} • Flagged by {item.flaggedBy}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        Review
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleApprove(item.id, "flagged " + item.type.toLowerCase())}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View All Flagged</Button>
            </CardContent>
          </Card>

          {/* Recent Actions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Moderation Actions</CardTitle>
              <CardDescription>Your latest moderation activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentActions.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.content}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                    <Badge variant="outline" className={getActionColor(item.action)}>
                      {item.action}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View Full Activity Log</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ModeratorDashboard;
