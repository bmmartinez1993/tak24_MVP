import React, { useState } from "react";
import { 
  Bell, 
  Calendar, 
  CheckCircle, 
  Clock, 
  FileText, 
  Home, 
  MessageSquare, 
  Settings, 
  Star, 
  TrendingUp, 
  User, 
  Users 
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";

interface Project {
  id: string;
  title: string;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  contractor?: string;
  location: string;
  budget: string;
  deadline: string;
  progress: number;
}

interface Notification {
  id: string;
  type: "message" | "update" | "reminder";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const mockProjects: Project[] = [
  {
    id: "1",
    title: "Nytt tak på enebolig",
    status: "in_progress",
    contractor: "Bergen Takservice AS",
    location: "Bergen",
    budget: "450 000 kr",
    deadline: "2025-03-15",
    progress: 65
  },
  {
    id: "2", 
    title: "Etterisolering av tak",
    status: "pending",
    location: "Oslo",
    budget: "180 000 kr",
    deadline: "2025-02-28",
    progress: 0
  },
  {
    id: "3",
    title: "Takrengjøring og vedlikehold",
    status: "completed",
    contractor: "Stavanger Tak & Vedlikehold",
    location: "Stavanger",
    budget: "25 000 kr",
    deadline: "2025-01-10",
    progress: 100
  }
];

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "message",
    title: "Nytt tilbud mottatt",
    description: "Bergen Takservice AS har sendt deg et tilbud på 450 000 kr",
    time: "2 timer siden",
    read: false
  },
  {
    id: "2",
    type: "update",
    title: "Prosjekt oppdatering",
    description: "Takarbeidet på Frogner er 65% ferdig",
    time: "1 dag siden",
    read: false
  },
  {
    id: "3",
    type: "reminder",
    title: "Møte i morgen",
    description: "Befaring med taktekker kl. 10:00",
    time: "2 dager siden",
    read: true
  }
];

export const Dashboard = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "messages" | "settings">("overview");

  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: Project["status"]) => {
    switch (status) {
      case "pending": return "Venter";
      case "in_progress": return "Pågår";
      case "completed": return "Ferdig";
      case "cancelled": return "Avbrutt";
      default: return status;
    }
  };

  const sidebarItems = [
    { id: "overview", label: "Oversikt", icon: Home },
    { id: "projects", label: "Prosjekter", icon: FileText },
    { id: "messages", label: "Meldinger", icon: MessageSquare },
    { id: "settings", label: "Innstillinger", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f7]">
      {/* Header */}
      <header className="bg-white border-b border-[#f4f4f4] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-[#212427]">Dashboard</h1>
            <Badge className="bg-[#fedaa0] text-[#212427] hover:bg-[#fedaa0]">
              Kunde
            </Badge>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </Button>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#212427] rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm">
                <div className="font-medium text-[#212427]">Ola Nordmann</div>
                <div className="text-gray-500">ola@example.com</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-[#f4f4f4] min-h-[calc(100vh-80px)]">
          <nav className="p-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === item.id
                        ? "bg-[#212427] text-white"
                        : "text-[#212427] hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Aktive prosjekter</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2</div>
                    <p className="text-xs text-muted-foreground">+1 fra forrige måned</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Fullførte prosjekter</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1</div>
                    <p className="text-xs text-muted-foreground">100% suksessrate</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total investering</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">655 000 kr</div>
                    <p className="text-xs text-muted-foreground">Alle prosjekter</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Gjennomsnittlig rating</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">4.8</div>
                    <p className="text-xs text-muted-foreground">Basert på 1 anmeldelse</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Projects */}
              <Card>
                <CardHeader>
                  <CardTitle>Siste prosjekter</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockProjects.slice(0, 3).map((project) => (
                      <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium text-[#212427]">{project.title}</h3>
                          <p className="text-sm text-gray-500">{project.location}</p>
                          {project.contractor && (
                            <p className="text-sm text-blue-600">{project.contractor}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-medium">{project.budget}</div>
                            <div className="text-sm text-gray-500">{project.deadline}</div>
                          </div>
                          
                          <Badge className={getStatusColor(project.status)}>
                            {getStatusText(project.status)}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Siste varsler</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockNotifications.slice(0, 3).map((notification) => (
                      <div key={notification.id} className={`flex items-start gap-3 p-3 rounded-lg ${
                        !notification.read ? "bg-blue-50" : "bg-gray-50"
                      }`}>
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          !notification.read ? "bg-blue-500" : "bg-gray-300"
                        }`} />
                        
                        <div className="flex-1">
                          <h4 className="font-medium text-[#212427]">{notification.title}</h4>
                          <p className="text-sm text-gray-600">{notification.description}</p>
                          <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#212427]">Mine prosjekter</h2>
                <Button className="bg-[#212427] hover:bg-[#212427]/90">
                  Nytt prosjekt
                </Button>
              </div>

              <div className="grid gap-6">
                {mockProjects.map((project) => (
                  <Card key={project.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{project.title}</CardTitle>
                        <Badge className={getStatusColor(project.status)}>
                          {getStatusText(project.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-500">Lokasjon</p>
                          <p className="font-medium">{project.location}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500">Budsjett</p>
                          <p className="font-medium">{project.budget}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500">Frist</p>
                          <p className="font-medium">{project.deadline}</p>
                        </div>
                      </div>

                      {project.contractor && (
                        <div className="mt-4">
                          <p className="text-sm text-gray-500">Taktekker</p>
                          <p className="font-medium text-blue-600">{project.contractor}</p>
                        </div>
                      )}

                      {project.status === "in_progress" && (
                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-sm text-gray-500">Fremdrift</p>
                            <p className="text-sm font-medium">{project.progress}%</p>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Meldinger
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Tidsplan
                        </Button>
                        <Button variant="outline" size="sm">
                          <FileText className="w-4 h-4 mr-2" />
                          Dokumenter
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "messages" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-[#212427]">Meldinger</h2>
              
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-[#212427] mb-2">Ingen meldinger ennå</h3>
                    <p className="text-gray-500">Når du starter et prosjekt, vil meldinger fra taktekkere vises her.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-[#212427]">Innstillinger</h2>
              
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Profil informasjon</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Navn</label>
                        <input 
                          type="text" 
                          defaultValue="Ola Nordmann"
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-gray-700">E-post</label>
                        <input 
                          type="email" 
                          defaultValue="ola@example.com"
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                    
                    <Button className="bg-[#212427] hover:bg-[#212427]/90">
                      Lagre endringer
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Varslingsinnstillinger</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">E-post varsler</h4>
                        <p className="text-sm text-gray-500">Motta varsler om prosjektoppdateringer på e-post</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    
                    <Separator />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">SMS varsler</h4>
                        <p className="text-sm text-gray-500">Motta viktige varsler på SMS</p>
                      </div>
                      <input type="checkbox" className="rounded" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};