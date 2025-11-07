import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, TrendingUp, CheckCircle2, AlertCircle } from "lucide-react";
import { AuthResult } from "@/utils/mockAuth";
import { useToast } from "@/hooks/use-toast";

interface CitizenDashboardProps {
  user: AuthResult;
}

const CitizenDashboard = ({ user }: CitizenDashboardProps) => {
  const { toast } = useToast();
  const [issueTitle, setIssueTitle] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleReportIssue = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Issue reported successfully",
      description: "Your issue has been submitted and will be reviewed shortly.",
    });
    setIssueTitle("");
    setIssueDescription("");
  };

  const handleProvideFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feedback submitted",
      description: "Thank you for your feedback!",
    });
    setFeedback("");
  };

  const mockIssues = [
    { id: 1, title: "Street light not working on Main St", status: "In Progress", date: "2 days ago" },
    { id: 2, title: "Pothole on Highway 101", status: "Resolved", date: "1 week ago" },
    { id: 3, title: "Park maintenance needed", status: "Under Review", date: "3 days ago" },
  ];

  const mockUpdates = [
    { id: 1, title: "New recycling program launching next month", author: "Mayor Johnson", date: "Yesterday" },
    { id: 2, title: "Town hall meeting scheduled", author: "Council Member Smith", date: "2 days ago" },
    { id: 3, title: "Road construction update", author: "Public Works Department", date: "3 days ago" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Resolved":
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      case "In Progress":
        return <TrendingUp className="h-4 w-4 text-warning" />;
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-success/10 text-success";
      case "In Progress":
        return "bg-warning/10 text-warning";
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
            <h1 className="text-3xl font-bold tracking-tight">Citizen Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.fullName}</p>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary">
            Citizen
          </Badge>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Report Issue */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                Report an Issue
              </CardTitle>
              <CardDescription>Let your representatives know about local concerns</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReportIssue} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="issueTitle">Issue Title</Label>
                  <Input
                    id="issueTitle"
                    placeholder="Brief description of the issue"
                    value={issueTitle}
                    onChange={(e) => setIssueTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="issueDescription">Details</Label>
                  <Textarea
                    id="issueDescription"
                    placeholder="Provide more details about the issue..."
                    rows={4}
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Submit Issue</Button>
              </form>
            </CardContent>
          </Card>

          {/* Provide Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-accent" />
                Provide Feedback
              </CardTitle>
              <CardDescription>Share your thoughts on policies and initiatives</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProvideFeedback} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="feedback">Your Feedback</Label>
                  <Textarea
                    id="feedback"
                    placeholder="Share your thoughts and suggestions..."
                    rows={8}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" variant="outline" className="w-full">Submit Feedback</Button>
              </form>
            </CardContent>
          </Card>

          {/* My Issues */}
          <Card>
            <CardHeader>
              <CardTitle>My Reported Issues</CardTitle>
              <CardDescription>Track the status of your submissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {mockIssues.map((issue) => (
                  <div key={issue.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{issue.title}</p>
                      <p className="text-xs text-muted-foreground">{issue.date}</p>
                    </div>
                    <Badge variant="outline" className={getStatusColor(issue.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(issue.status)}
                        {issue.status}
                      </span>
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View All Issues</Button>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recent Updates
              </CardTitle>
              <CardDescription>Stay informed about local developments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {mockUpdates.map((update) => (
                  <div key={update.id} className="p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <p className="text-sm font-medium mb-1">{update.title}</p>
                    <p className="text-xs text-muted-foreground">By {update.author}</p>
                    <p className="text-xs text-muted-foreground">{update.date}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View All Updates</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
