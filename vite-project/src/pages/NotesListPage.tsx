import React, { useState, useEffect } from "react";
import { type Note, getNotes, deleteNote } from "../services/api";
import { useNavigate } from "react-router-dom";
import EditNoteModal from "../components/EditNoteModal";
import {
    Container,
    Typography,
    Button,
    GridLegacy as Grid,
    Card,
    CardContent,
    CardActions,
    CircularProgress,
    Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const NotesListPage: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const [editingNote, setEditingNote] = useState<Note | null>(null);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                setLoading(true);
                const data = await getNotes();
                setNotes(data);
                setError(null);
            } catch (err) {
                setError("Не удалось загрузить заметки.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();
    }, []);

    const handleDelete = async (id: number) => {
        if (window.confirm("Вы уверены, что хотите удалить эту заметку?")) {
            try {
                await deleteNote(id);
                setNotes(notes.filter((note) => note.id !== id));
            } catch {
                setError("Ошибка при удалении заметки.");
            }
        }
    };

    const handleUpdate = (updatedNote: Note) => {
        setNotes(
            notes.map((note) =>
                note.id === updatedNote.id ? updatedNote : note
            )
        );
    };

    if (loading) {
        return (
            <Container
                sx={{ display: "flex", justifyContent: "center", mt: 4 }}
            >
                <CircularProgress />
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Alert severity="error">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h3" component="h1" gutterBottom>
                Страница заметок
            </Typography>
            <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => navigate("/add")}
                sx={{ mb: 3 }}
            >
                Добавить заметку
            </Button>

            <Grid container spacing={3}>
                {notes.map((note) => (
                    <Grid item key={note.id} xs={12} sm={6} md={4}>
                        <Card
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography
                                    gutterBottom
                                    variant="h5"
                                    component="h2"
                                >
                                    {note.title}
                                </Typography>
                                <Typography>{note.content}</Typography>
                            </CardContent>
                            <CardActions>
                                <Button
                                    size="small"
                                    startIcon={<EditIcon />}
                                    onClick={() => setEditingNote(note)}
                                >
                                    Редактировать
                                </Button>
                                <Button
                                    size="small"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                                    onClick={() => handleDelete(note.id)}
                                >
                                    Удалить
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <EditNoteModal
                note={editingNote}
                open={!!editingNote}
                onClose={() => setEditingNote(null)}
                onUpdate={handleUpdate}
            />
        </Container>
    );
};

export default NotesListPage;
