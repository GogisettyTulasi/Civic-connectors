import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { AuthResult } from "@/utils/mockAuth";
import { useToast } from "@/hooks/use-toast";

interface PoliticianDashboardProps {
  user: AuthResult;
}

const PoliticianDashboard = ({ user }: PoliticianDashboardProps) => {
  const { toast } = useToast();
  const [updateText, setUpdateText] = useState("");
  const [response, setResponse] = useState("");

  const handlePostUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Update posted successfully",
      description: "Your update has been published to citizens.",
    });
    setUpdateText("");
  };

  const handleRespond = (issueId: number) => {
    toast({
      title: "Response sent",
      description: "Your response has been sent to the citizen.",
    });
    setResponse("");
  };

  const assignedIssues = [
    { id: 1, title: "Street light not working on Main St", citizen: "John Doe", priority: "High", date: "2 days ago" },
    { id: 2, title: "Community center needs renovation", citizen: "Jane Smith", priority: "Medium", date: "1 week ago" },
    { id: 3, title: "Traffic signal timing issues", citizen: "Bob Johnson", priority: "High", date: "3 days ago" },
  ];

  const recentFeedback = [
    { id: 1, text: "The new recycling program is a great initiative!", author: "Alice Brown", sentiment: "Positive" },
    { id: 2, text: "Concerned about the proposed budget cuts to education.", author: "Mike Wilson", sentiment: "Concern" },
    { id: 3, text: "Thank you for addressing the parking issues downtown.", author: "Sarah Davis", sentiment: "Positive" },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-destructive/10 text-destructive";
      case "Medium":
        return "bg-warning/10 text-warning";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Positive":
        return "bg-success/10 text-success";
      case "Concern":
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
            <h1 className="text-3xl font-bold tracking-tight">Politician Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.fullName}</p>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary">
            Politician
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">5 high priority</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Responses Sent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">147</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Updates Posted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Post Update */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Post Update
              </CardTitle>
              <CardDescription>Share updates and announcements with citizens</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePostUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="update">Your Update</Label>
                  <Textarea
                    id="update"
                    placeholder="Share news, announcements, or project updates..."
                    rows={6}
                    value={updateText}
                    onChange={(e) => setUpdateText(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Publish Update
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Recent Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-accent" />
                Recent Feedback
              </CardTitle>
              <CardDescription>Citizens' thoughts and concerns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentFeedback.map((feedback) => (
                  <div key={feedback.id} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm flex-1">{feedback.text}</p>
                      <Badge variant="outline" className={getSentimentColor(feedback.sentiment)}>
                        {feedback.sentiment}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">— {feedback.author}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full">View All Feedback</Button>
            </CardContent>
          </Card>

          {/* Assigned Issues */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Assigned Issues
              </CardTitle>
              <CardDescription>Citizen concerns requiring your attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {assignedIssues.map((issue) => (
                <div key={issue.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 space-y-1">
                      <p className="font-medium">{issue.title}</p>
                      <p className="text-sm text-muted-foreground">Reported by {issue.citizen} • {issue.date}</p>
                    </div>
                    <Badge variant="outline" className={getPriorityColor(issue.priority)}>
                      {issue.priority} Priority
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1">
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Mark Resolved
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">View All Issues</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PoliticianDashboard;
