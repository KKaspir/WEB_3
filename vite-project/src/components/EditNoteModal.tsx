import React, { useState, useEffect } from "react";
import { type Note, type NotePayload, updateNote } from "../services/api";

// Импортируем компоненты MUI для модального окна
import {
    Modal,
    Box,
    Typography,
    TextField,
    Button,
    Alert,
} from "@mui/material";

// Описываем, какие пропсы (props) будет принимать наш компонент
interface EditNoteModalProps {
    note: Note | null; // Заметка для редактирования, или null если окно закрыто
    open: boolean; // Открыто ли окно
    onClose: () => void; // Функция для закрытия окна
    onUpdate: (updatedNote: Note) => void; // Функция, которая вызовется после успешного обновления
}

// Стили для Box внутри модального окна
const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
};

const EditNoteModal: React.FC<EditNoteModalProps> = ({
    note,
    open,
    onClose,
    onUpdate,
}) => {
    // Внутреннее состояние для полей формы
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState<string | null>(null);

    // Этот хук синхронизирует состояние формы с пропсами.
    // Когда пользователь кликает на "Редактировать", пропс 'note' меняется,
    // и этот код заполнит поля формы данными из выбранной заметки.
    useEffect(() => {
        if (note) {
            setTitle(note.title);
            setContent(note.content);
        }
    }, [note]);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!note) return; // Если по какой-то причине заметки нет, ничего не делаем

        if (!title.trim()) {
            setError("Заголовок не может быть пустым.");
            return;
        }

        const updatedPayload: NotePayload = { title, content };

        try {
            const updatedNote = await updateNote(note.id, updatedPayload);
            onUpdate(updatedNote); // Передаем обновленную заметку родителю
            onClose(); // Закрываем окно
        } catch (err) {
            setError("Не удалось обновить заметку.");
            console.error(err);
        }
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
        >
            <Box sx={style} component="form" onSubmit={handleSubmit}>
                <Typography id="modal-title" variant="h6" component="h2">
                    Редактировать заметку
                </Typography>
                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}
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
                <Box
                    sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}
                >
                    <Button onClick={onClose} sx={{ mr: 1 }}>
                        Отмена
                    </Button>
                    <Button type="submit" variant="contained">
                        Сохранить
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default EditNoteModal;
