import { useState } from 'react';
import { useInquiries, Inquiry } from '../context/InquiryContext';
import { useContent } from '../context/ContentContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { 
  Mail, 
  Phone, 
  Building2, 
  Calendar, 
  DollarSign, 
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Pencil,
  Trash2,
  Briefcase,
  FolderKanban,
  Code,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { ProjectForm } from '../components/admin/ProjectForm';
import { ServiceForm } from '../components/admin/ServiceForm';
import { TechStackForm } from '../components/admin/TechStackForm';
import { toast } from 'sonner';
import type { Project, Service } from '../context/ContentContext';

type ActiveTab = 'inquiries' | 'projects' | 'services' | 'techstack';

export function AdminDashboard({ onLogout }: { onLogout?: () => void }) {
  const { inquiries, updateInquiryStatus } = useInquiries();
  const { projects, services, techStack, addProject, updateProject, deleteProject, addService, updateService, deleteService, updateTechStack } = useContent();
  
  const [activeTab, setActiveTab] = useState<ActiveTab>('inquiries');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Content management states
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [showTechStackForm, setShowTechStackForm] = useState(false);

  const filteredInquiries = statusFilter === 'all'
    ? inquiries
    : inquiries.filter((inq) => inq.status === statusFilter);

  const stats = {
    total: inquiries.length,
    new: inquiries.filter((i) => i.status === 'new').length,
    read: inquiries.filter((i) => i.status === 'read').length,
    responded: inquiries.filter((i) => i.status === 'responded').length,
  };

  const getStatusIcon = (status: Inquiry['status']) => {
    switch (status) {
      case 'new':
        return <AlertCircle className="h-4 w-4" />;
      case 'read':
        return <Clock className="h-4 w-4" />;
      case 'responded':
        return <CheckCircle2 className="h-4 w-4" />;
    }
  };

  const getStatusVariant = (status: Inquiry['status']): 'default' | 'secondary' | 'outline' => {
    switch (status) {
      case 'new':
        return 'default';
      case 'read':
        return 'secondary';
      case 'responded':
        return 'outline';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleViewDetails = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    if (inquiry.status === 'new') {
      updateInquiryStatus(inquiry.id, 'read');
    }
  };

  // Project handlers
  const handleAddProject = (project: Omit<Project, 'id'>) => {
    addProject(project);
    setShowProjectForm(false);
    toast.success('Project added successfully!');
  };

  const handleUpdateProject = (project: Omit<Project, 'id'>) => {
    if (editingProject) {
      updateProject(editingProject.id, project);
      setEditingProject(null);
      toast.success('Project updated successfully!');
    }
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(id);
      toast.success('Project deleted successfully!');
    }
  };

  // Service handlers
  const handleAddService = (service: Omit<Service, 'id'>) => {
    addService(service);
    setShowServiceForm(false);
    toast.success('Service added successfully!');
  };

  const handleUpdateService = (service: Omit<Service, 'id'>) => {
    if (editingService) {
      updateService(editingService.id, service);
      setEditingService(null);
      toast.success('Service updated successfully!');
    }
  };

  const handleDeleteService = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      deleteService(id);
      toast.success('Service deleted successfully!');
    }
  };

  // Tech stack handler
  const handleUpdateTechStack = (newTechStack: typeof techStack) => {
    updateTechStack(newTechStack);
    setShowTechStackForm(false);
    toast.success('Tech stack updated successfully!');
  };

  const navItems = [
    { id: 'inquiries' as ActiveTab, label: 'Inquiries', icon: MessageSquare, badge: stats.new },
    { id: 'projects' as ActiveTab, label: 'Projects', icon: FolderKanban },
    { id: 'services' as ActiveTab, label: 'Services', icon: Briefcase },
    { id: 'techstack' as ActiveTab, label: 'Tech Stack', icon: Code },
  ];

  return (
    <div className="flex min-h-screen bg-secondary/20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-border flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 mb-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <h2 className="flex-1">Admin Dashboard</h2>
            {onLogout && (
              <button
                onClick={onLogout}
                title="Sign out"
                className="text-muted-foreground hover:text-destructive transition p-1 rounded-md hover:bg-destructive/10"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">Manage your content</p>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-secondary text-foreground'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <Badge 
                        variant={isActive ? 'secondary' : 'default'} 
                        className="ml-auto"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Inquiries Tab */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div>
                <h1 className="mb-2">Inquiries</h1>
                <p className="text-muted-foreground">View and manage customer inquiries</p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Inquiries</p>
                        <p className="text-2xl font-semibold">{stats.total}</p>
                      </div>
                      <MessageSquare className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">New</p>
                        <p className="text-2xl font-semibold text-primary">{stats.new}</p>
                      </div>
                      <AlertCircle className="h-8 w-8 text-primary" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Read</p>
                        <p className="text-2xl font-semibold">{stats.read}</p>
                      </div>
                      <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Responded</p>
                        <p className="text-2xl font-semibold text-green-600">{stats.responded}</p>
                      </div>
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Inquiries Table */}
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <CardTitle>Inquiries</CardTitle>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Inquiries</SelectItem>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="responded">Responded</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredInquiries.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No inquiries yet. When users submit the contact form, they'll appear here.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Budget</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredInquiries.map((inquiry) => (
                            <TableRow key={inquiry.id}>
                              <TableCell className="text-sm">
                                {formatDate(inquiry.timestamp)}
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p>{inquiry.name}</p>
                                  {inquiry.company && (
                                    <p className="text-xs text-muted-foreground">{inquiry.company}</p>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="text-sm">{inquiry.email}</TableCell>
                              <TableCell className="text-sm">{inquiry.budget}</TableCell>
                              <TableCell>
                                <Badge variant={getStatusVariant(inquiry.status)} className="gap-1">
                                  {getStatusIcon(inquiry.status)}
                                  {inquiry.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleViewDetails(inquiry)}
                                >
                                  View Details
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="mb-2">Portfolio Projects</h1>
                  <p className="text-muted-foreground">Manage your portfolio projects ({projects.length})</p>
                </div>
                <Button onClick={() => setShowProjectForm(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Project
                </Button>
              </div>

              <div className="space-y-4">
                {projects.map((project) => (
                  <Card key={project.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3>{project.title}</h3>
                            {project.featured && (
                              <Badge variant="default">Featured</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{project.summary}</p>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">{project.category}</Badge>
                            {project.tech.slice(0, 3).map((tech) => (
                              <Badge key={tech} variant="outline">{tech}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingProject(project)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteProject(project.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="mb-2">Services</h1>
                  <p className="text-muted-foreground">Manage your service offerings ({services.length})</p>
                </div>
                <Button onClick={() => setShowServiceForm(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Service
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Card key={service.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h3 className="mb-2">{service.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {service.deliverables.map((item) => (
                              <Badge key={item} variant="secondary" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingService(service)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteService(service.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Tab */}
          {activeTab === 'techstack' && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="mb-2">Technology Stack</h1>
                  <p className="text-muted-foreground">Manage the technologies you use</p>
                </div>
                <Button onClick={() => setShowTechStackForm(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Tech Stack
                </Button>
              </div>

              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-3">Frontend</h3>
                      <div className="flex flex-wrap gap-2">
                        {techStack.frontend.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-3">Backend & Database</h3>
                      <div className="flex flex-wrap gap-2">
                        {techStack.backend.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-3">Tools & Platforms</h3>
                      <div className="flex flex-wrap gap-2">
                        {techStack.tools.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Inquiry Details Dialog */}
        <Dialog open={!!selectedInquiry} onOpenChange={() => setSelectedInquiry(null)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Inquiry Details</DialogTitle>
              <DialogDescription>
                Review and manage this inquiry
              </DialogDescription>
            </DialogHeader>

            {selectedInquiry && (
              <div className="space-y-6">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <Badge variant={getStatusVariant(selectedInquiry.status)} className="gap-1">
                      {getStatusIcon(selectedInquiry.status)}
                      {selectedInquiry.status}
                    </Badge>
                  </div>
                  <Select
                    value={selectedInquiry.status}
                    onValueChange={(value) => {
                      updateInquiryStatus(selectedInquiry.id, value as Inquiry['status']);
                      setSelectedInquiry({ ...selectedInquiry, status: value as Inquiry['status'] });
                    }}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="read">Read</SelectItem>
                      <SelectItem value="responded">Responded</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3>Contact Information</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <a href={`mailto:${selectedInquiry.email}`} className="hover:underline">
                          {selectedInquiry.email}
                        </a>
                      </div>
                    </div>

                    {selectedInquiry.phone && (
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <a href={`tel:${selectedInquiry.phone}`} className="hover:underline">
                            {selectedInquiry.phone}
                          </a>
                        </div>
                      </div>
                    )}

                    {selectedInquiry.company && (
                      <div className="flex items-start gap-3">
                        <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Company</p>
                          <p>{selectedInquiry.company}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Budget</p>
                        <p>{selectedInquiry.budget}</p>
                      </div>
                    </div>
                  </div>

                  {selectedInquiry.preferredStartDate && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Preferred Start Date</p>
                        <p>{new Date(selectedInquiry.preferredStartDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Description */}
                <div>
                  <h3 className="mb-3">Project Description</h3>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted p-4 rounded-lg">
                    {selectedInquiry.projectDescription}
                  </p>
                </div>

                {/* Timestamp */}
                <div>
                  <p className="text-sm text-muted-foreground">
                    Submitted on {formatDate(selectedInquiry.timestamp)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button asChild className="flex-1">
                    <a href={`mailto:${selectedInquiry.email}`}>
                      <Mail className="mr-2 h-4 w-4" />
                      Reply via Email
                    </a>
                  </Button>
                  {selectedInquiry.phone && (
                    <Button asChild variant="outline" className="flex-1">
                      <a href={`tel:${selectedInquiry.phone}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Project Form Dialog */}
        <Dialog open={showProjectForm || !!editingProject} onOpenChange={() => {
          setShowProjectForm(false);
          setEditingProject(null);
        }}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
              <DialogDescription>
                {editingProject ? 'Update the project details below' : 'Fill in the details to add a new project to your portfolio'}
              </DialogDescription>
            </DialogHeader>
            <ProjectForm
              project={editingProject || undefined}
              onSubmit={editingProject ? handleUpdateProject : handleAddProject}
              onCancel={() => {
                setShowProjectForm(false);
                setEditingProject(null);
              }}
            />
          </DialogContent>
        </Dialog>

        {/* Service Form Dialog */}
        <Dialog open={showServiceForm || !!editingService} onOpenChange={() => {
          setShowServiceForm(false);
          setEditingService(null);
        }}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
              <DialogDescription>
                {editingService ? 'Update the service details below' : 'Fill in the details to add a new service'}
              </DialogDescription>
            </DialogHeader>
            <ServiceForm
              service={editingService || undefined}
              onSubmit={editingService ? handleUpdateService : handleAddService}
              onCancel={() => {
                setShowServiceForm(false);
                setEditingService(null);
              }}
            />
          </DialogContent>
        </Dialog>

        {/* Tech Stack Form Dialog */}
        <Dialog open={showTechStackForm} onOpenChange={() => setShowTechStackForm(false)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Technology Stack</DialogTitle>
              <DialogDescription>
                Update the technologies you use for frontend, backend, and tools
              </DialogDescription>
            </DialogHeader>
            <TechStackForm
              techStack={techStack}
              onSubmit={handleUpdateTechStack}
              onCancel={() => setShowTechStackForm(false)}
            />
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
