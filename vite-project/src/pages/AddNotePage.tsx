// src/pages/AddNotePage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createNote, type NotePayload } from "../services/api";
import {
    Container,
    Typography,
    TextField,
    Button,
    Box,
    Alert,
} from "@mui/material";

const AddNotePage: React.FC = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!title.trim()) {
            setError("Заголовок не может быть пустым.");
            return;
        }

        const newNote: NotePayload = { title, content };

        try {
            await createNote(newNote);
            navigate("/"); // Возвращаемся на главную страницу после успеха
        } catch (err) {
            setError("Не удалось создать заметку.");
            console.error(err);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Новая заметка
            </Typography>
            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}
            <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="title"
                    label="Заголовок"
                    name="title"
                    autoFocus
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    name="content"
                    label="Содержимое"
                    id="content"
                    multiline
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{ mt: 3, mb: 2 }}
                >
                    Сохранить
                </Button>
                <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => navigate("/")}
                >
                    Отмена
                </Button>
            </Box>
        </Container>
    );
};

export default AddNotePage;
