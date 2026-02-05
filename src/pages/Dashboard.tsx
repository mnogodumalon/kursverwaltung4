import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import {
  GraduationCap,
  Users,
  UserCheck,
  DoorOpen,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';
import { format } from 'date-fns';
import { de } from 'date-fns/locale';
import { LivingAppsService, extractRecordId, createRecordUrl } from '@/services/livingAppsService';
import { APP_IDS } from '@/types/app';
import type {
  Courses,
  Instructors,
  Participants,
  Rooms,
  Registrations,
} from '@/types/app';

export default function Dashboard() {
  const [courses, setCourses] = useState<Courses[]>([]);
  const [instructors, setInstructors] = useState<Instructors[]>([]);
  const [participants, setParticipants] = useState<Participants[]>([]);
  const [rooms, setRooms] = useState<Rooms[]>([]);
  const [registrations, setRegistrations] = useState<Registrations[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('courses');

  // Dialog states
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [dialogType, setDialogType] = useState<string>('');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ type: string; id: string } | null>(null);

  // Form states
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [coursesData, instructorsData, participantsData, roomsData, registrationsData] =
        await Promise.all([
          LivingAppsService.getCourses(),
          LivingAppsService.getInstructors(),
          LivingAppsService.getParticipants(),
          LivingAppsService.getRooms(),
          LivingAppsService.getRegistrations(),
        ]);
      setCourses(coursesData);
      setInstructors(instructorsData);
      setParticipants(participantsData);
      setRooms(roomsData);
      setRegistrations(registrationsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const openCreateDialog = (type: string) => {
    setDialogType(type);
    setDialogMode('create');
    setFormData({});
    setEditingItem(null);
    setDialogOpen(true);
  };

  const openEditDialog = (type: string, item: any) => {
    setDialogType(type);
    setDialogMode('edit');
    setEditingItem(item);
    setFormData({ ...item.fields });
    setDialogOpen(true);
  };

  const openDeleteDialog = (type: string, id: string) => {
    setItemToDelete({ type, id });
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      switch (itemToDelete.type) {
        case 'course':
          await LivingAppsService.deleteCourse(itemToDelete.id);
          setCourses((prev) => prev.filter((c) => c.record_id !== itemToDelete.id));
          break;
        case 'instructor':
          await LivingAppsService.deleteInstructor(itemToDelete.id);
          setInstructors((prev) => prev.filter((i) => i.record_id !== itemToDelete.id));
          break;
        case 'participant':
          await LivingAppsService.deleteParticipant(itemToDelete.id);
          setParticipants((prev) => prev.filter((p) => p.record_id !== itemToDelete.id));
          break;
        case 'room':
          await LivingAppsService.deleteRoom(itemToDelete.id);
          setRooms((prev) => prev.filter((r) => r.record_id !== itemToDelete.id));
          break;
        case 'registration':
          await LivingAppsService.deleteRegistration(itemToDelete.id);
          setRegistrations((prev) => prev.filter((r) => r.record_id !== itemToDelete.id));
          break;
      }
    } catch (error) {
      console.error('Error deleting:', error);
    } finally {
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  const handleSubmit = async () => {
    try {
      switch (dialogType) {
        case 'course':
          if (dialogMode === 'create') {
            const created = await LivingAppsService.createCourse(formData);
            const newCourses = await LivingAppsService.getCourses();
            setCourses(newCourses);
          } else {
            await LivingAppsService.updateCourse(editingItem.record_id, formData);
            setCourses(await LivingAppsService.getCourses());
          }
          break;
        case 'instructor':
          if (dialogMode === 'create') {
            await LivingAppsService.createInstructor(formData);
            setInstructors(await LivingAppsService.getInstructors());
          } else {
            await LivingAppsService.updateInstructor(editingItem.record_id, formData);
            setInstructors(await LivingAppsService.getInstructors());
          }
          break;
        case 'participant':
          if (dialogMode === 'create') {
            await LivingAppsService.createParticipant(formData);
            setParticipants(await LivingAppsService.getParticipants());
          } else {
            await LivingAppsService.updateParticipant(editingItem.record_id, formData);
            setParticipants(await LivingAppsService.getParticipants());
          }
          break;
        case 'room':
          if (dialogMode === 'create') {
            await LivingAppsService.createRoom(formData);
            setRooms(await LivingAppsService.getRooms());
          } else {
            await LivingAppsService.updateRoom(editingItem.record_id, formData);
            setRooms(await LivingAppsService.getRooms());
          }
          break;
        case 'registration':
          if (dialogMode === 'create') {
            await LivingAppsService.createRegistration(formData);
            setRegistrations(await LivingAppsService.getRegistrations());
          } else {
            await LivingAppsService.updateRegistration(editingItem.record_id, formData);
            setRegistrations(await LivingAppsService.getRegistrations());
          }
          break;
      }
      setDialogOpen(false);
      setFormData({});
    } catch (error) {
      console.error('Error saving:', error);
    }
  };

  const getInstructorName = (url: string | undefined) => {
    if (!url) return '-';
    const id = extractRecordId(url);
    const instructor = instructors.find((i) => i.record_id === id);
    return instructor?.fields.name || '-';
  };

  const getRoomName = (url: string | undefined) => {
    if (!url) return '-';
    const id = extractRecordId(url);
    const room = rooms.find((r) => r.record_id === id);
    return room?.fields.name || '-';
  };

  const getParticipantName = (url: string | undefined) => {
    if (!url) return '-';
    const id = extractRecordId(url);
    const participant = participants.find((p) => p.record_id === id);
    return participant?.fields.name || '-';
  };

  const getCourseName = (url: string | undefined) => {
    if (!url) return '-';
    const id = extractRecordId(url);
    const course = courses.find((c) => c.record_id === id);
    return course?.fields.title || '-';
  };

  const formatDate = (date: string | undefined) => {
    if (!date) return '-';
    try {
      return format(new Date(date), 'dd.MM.yyyy', { locale: de });
    } catch {
      return date;
    }
  };

  const formatPrice = (price: number | undefined) => {
    if (price === undefined) return '-';
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const getRegistrationCountForCourse = (courseId: string) => {
    return registrations.filter(
      (r) => extractRecordId(r.fields.course) === courseId
    ).length;
  };

  const stats = {
    totalCourses: courses.length,
    totalInstructors: instructors.length,
    totalParticipants: participants.length,
    totalRooms: rooms.length,
    totalRegistrations: registrations.length,
    paidRegistrations: registrations.filter((r) => r.fields.paid).length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-[var(--font-sans)]">
      <div className="max-w-[1400px] mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
            Kursverwaltung
          </h1>
          <p className="text-muted-foreground mt-1">
            Verwalten Sie Kurse, Dozenten, Teilnehmer und Anmeldungen
          </p>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalCourses}</p>
                  <p className="text-sm text-muted-foreground">Kurse</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalInstructors}</p>
                  <p className="text-sm text-muted-foreground">Dozenten</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <UserCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stats.totalParticipants}</p>
                  <p className="text-sm text-muted-foreground">Teilnehmer</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <ClipboardList className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {stats.paidRegistrations}/{stats.totalRegistrations}
                  </p>
                  <p className="text-sm text-muted-foreground">Bezahlt</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 flex-wrap h-auto gap-1">
            <TabsTrigger value="courses" className="gap-2">
              <GraduationCap className="h-4 w-4" />
              <span className="hidden sm:inline">Kurse</span>
            </TabsTrigger>
            <TabsTrigger value="instructors" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Dozenten</span>
            </TabsTrigger>
            <TabsTrigger value="participants" className="gap-2">
              <UserCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Teilnehmer</span>
            </TabsTrigger>
            <TabsTrigger value="rooms" className="gap-2">
              <DoorOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Räume</span>
            </TabsTrigger>
            <TabsTrigger value="registrations" className="gap-2">
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Anmeldungen</span>
            </TabsTrigger>
          </TabsList>

          {/* Courses Tab */}
          <TabsContent value="courses">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Kurse</CardTitle>
                <Button onClick={() => openCreateDialog('course')} size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Neuer Kurs
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Titel</TableHead>
                      <TableHead className="hidden md:table-cell">Dozent</TableHead>
                      <TableHead className="hidden md:table-cell">Startdatum</TableHead>
                      <TableHead className="hidden lg:table-cell">Raum</TableHead>
                      <TableHead>Preis</TableHead>
                      <TableHead className="hidden sm:table-cell">Anmeldungen</TableHead>
                      <TableHead className="text-right">Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          Keine Kurse vorhanden
                        </TableCell>
                      </TableRow>
                    ) : (
                      courses.map((course) => (
                        <TableRow key={course.record_id}>
                          <TableCell className="font-medium">{course.fields.title}</TableCell>
                          <TableCell className="hidden md:table-cell">
                            {getInstructorName(course.fields.instructor)}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatDate(course.fields.start_date)}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {getRoomName(course.fields.room)}
                          </TableCell>
                          <TableCell>{formatPrice(course.fields.price)}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <Badge variant="secondary">
                              {getRegistrationCountForCourse(course.record_id)}/
                              {course.fields.max_participants}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog('course', course)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openDeleteDialog('course', course.record_id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Instructors Tab */}
          <TabsContent value="instructors">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Dozenten</CardTitle>
                <Button onClick={() => openCreateDialog('instructor')} size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Neuer Dozent
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>E-Mail</TableHead>
                      <TableHead className="hidden md:table-cell">Telefon</TableHead>
                      <TableHead className="hidden sm:table-cell">Fachgebiet</TableHead>
                      <TableHead className="text-right">Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {instructors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                          Keine Dozenten vorhanden
                        </TableCell>
                      </TableRow>
                    ) : (
                      instructors.map((instructor) => (
                        <TableRow key={instructor.record_id}>
                          <TableCell className="font-medium">{instructor.fields.name}</TableCell>
                          <TableCell>{instructor.fields.email}</TableCell>
                          <TableCell className="hidden md:table-cell">
                            {instructor.fields.phone || '-'}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {instructor.fields.specialty || '-'}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog('instructor', instructor)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  openDeleteDialog('instructor', instructor.record_id)
                                }
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Participants Tab */}
          <TabsContent value="participants">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Teilnehmer</CardTitle>
                <Button onClick={() => openCreateDialog('participant')} size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Neuer Teilnehmer
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>E-Mail</TableHead>
                      <TableHead className="hidden md:table-cell">Telefon</TableHead>
                      <TableHead className="hidden sm:table-cell">Geburtsdatum</TableHead>
                      <TableHead className="text-right">Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {participants.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                          Keine Teilnehmer vorhanden
                        </TableCell>
                      </TableRow>
                    ) : (
                      participants.map((participant) => (
                        <TableRow key={participant.record_id}>
                          <TableCell className="font-medium">{participant.fields.name}</TableCell>
                          <TableCell>{participant.fields.email}</TableCell>
                          <TableCell className="hidden md:table-cell">
                            {participant.fields.phone || '-'}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {formatDate(participant.fields.birthdate)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog('participant', participant)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  openDeleteDialog('participant', participant.record_id)
                                }
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rooms Tab */}
          <TabsContent value="rooms">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Räume</CardTitle>
                <Button onClick={() => openCreateDialog('room')} size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Neuer Raum
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Raumname</TableHead>
                      <TableHead>Gebäude</TableHead>
                      <TableHead>Kapazität</TableHead>
                      <TableHead className="text-right">Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rooms.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          Keine Räume vorhanden
                        </TableCell>
                      </TableRow>
                    ) : (
                      rooms.map((room) => (
                        <TableRow key={room.record_id}>
                          <TableCell className="font-medium">{room.fields.name}</TableCell>
                          <TableCell>{room.fields.building || '-'}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{room.fields.capacity} Plätze</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog('room', room)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openDeleteDialog('room', room.record_id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Registrations Tab */}
          <TabsContent value="registrations">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg font-semibold">Anmeldungen</CardTitle>
                <Button onClick={() => openCreateDialog('registration')} size="sm">
                  <Plus className="h-4 w-4 mr-1" /> Neue Anmeldung
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teilnehmer</TableHead>
                      <TableHead>Kurs</TableHead>
                      <TableHead className="hidden sm:table-cell">Anmeldedatum</TableHead>
                      <TableHead>Bezahlt</TableHead>
                      <TableHead className="text-right">Aktionen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                          Keine Anmeldungen vorhanden
                        </TableCell>
                      </TableRow>
                    ) : (
                      registrations.map((registration) => (
                        <TableRow key={registration.record_id}>
                          <TableCell className="font-medium">
                            {getParticipantName(registration.fields.participant)}
                          </TableCell>
                          <TableCell>{getCourseName(registration.fields.course)}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {formatDate(registration.fields.registration_date)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={registration.fields.paid ? 'default' : 'secondary'}
                              className={
                                registration.fields.paid
                                  ? 'bg-[hsl(var(--success))] hover:bg-[hsl(var(--success))]'
                                  : ''
                              }
                            >
                              {registration.fields.paid ? 'Ja' : 'Nein'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog('registration', registration)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  openDeleteDialog('registration', registration.record_id)
                                }
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === 'create' ? 'Neu erstellen' : 'Bearbeiten'}:{' '}
              {dialogType === 'course'
                ? 'Kurs'
                : dialogType === 'instructor'
                ? 'Dozent'
                : dialogType === 'participant'
                ? 'Teilnehmer'
                : dialogType === 'room'
                ? 'Raum'
                : 'Anmeldung'}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {dialogType === 'course' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="title">Titel *</Label>
                  <Input
                    id="title"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Beschreibung</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="start_date">Startdatum *</Label>
                    <Input
                      id="start_date"
                      type="date"
                      value={formData.start_date || ''}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="end_date">Enddatum *</Label>
                    <Input
                      id="end_date"
                      type="date"
                      value={formData.end_date || ''}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="max_participants">Max. Teilnehmer *</Label>
                    <Input
                      id="max_participants"
                      type="number"
                      value={formData.max_participants || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, max_participants: parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="price">Preis (€) *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="instructor">Dozent *</Label>
                  <Select
                    value={extractRecordId(formData.instructor) || ''}
                    onValueChange={(val) =>
                      setFormData({
                        ...formData,
                        instructor: createRecordUrl(APP_IDS.INSTRUCTORS, val),
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Dozent auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      {instructors.map((i) => (
                        <SelectItem key={i.record_id} value={i.record_id}>
                          {i.fields.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="room">Raum</Label>
                  <Select
                    value={extractRecordId(formData.room) || ''}
                    onValueChange={(val) =>
                      setFormData({
                        ...formData,
                        room: val ? createRecordUrl(APP_IDS.ROOMS, val) : undefined,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Raum auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      {rooms.map((r) => (
                        <SelectItem key={r.record_id} value={r.record_id}>
                          {r.fields.name} ({r.fields.building})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {dialogType === 'instructor' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="specialty">Fachgebiet</Label>
                  <Input
                    id="specialty"
                    value={formData.specialty || ''}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  />
                </div>
              </>
            )}

            {dialogType === 'participant' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="birthdate">Geburtsdatum</Label>
                  <Input
                    id="birthdate"
                    type="date"
                    value={formData.birthdate || ''}
                    onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                  />
                </div>
              </>
            )}

            {dialogType === 'room' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="name">Raumname *</Label>
                  <Input
                    id="name"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="building">Gebäude</Label>
                  <Input
                    id="building"
                    value={formData.building || ''}
                    onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="capacity">Kapazität *</Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.capacity || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
              </>
            )}

            {dialogType === 'registration' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="participant">Teilnehmer *</Label>
                  <Select
                    value={extractRecordId(formData.participant) || ''}
                    onValueChange={(val) =>
                      setFormData({
                        ...formData,
                        participant: createRecordUrl(APP_IDS.PARTICIPANTS, val),
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Teilnehmer auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      {participants.map((p) => (
                        <SelectItem key={p.record_id} value={p.record_id}>
                          {p.fields.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="course">Kurs *</Label>
                  <Select
                    value={extractRecordId(formData.course) || ''}
                    onValueChange={(val) =>
                      setFormData({
                        ...formData,
                        course: createRecordUrl(APP_IDS.COURSES, val),
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Kurs auswählen" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((c) => (
                        <SelectItem key={c.record_id} value={c.record_id}>
                          {c.fields.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="registration_date">Anmeldedatum *</Label>
                  <Input
                    id="registration_date"
                    type="date"
                    value={formData.registration_date || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, registration_date: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="paid"
                    checked={formData.paid || false}
                    onCheckedChange={(checked) => setFormData({ ...formData, paid: checked })}
                  />
                  <Label htmlFor="paid">Bezahlt</Label>
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Abbrechen
            </Button>
            <Button onClick={handleSubmit}>
              {dialogMode === 'create' ? 'Erstellen' : 'Speichern'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Löschen bestätigen</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Sind Sie sicher, dass Sie diesen Eintrag löschen möchten? Diese Aktion kann nicht
            rückgängig gemacht werden.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Abbrechen
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Löschen
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
